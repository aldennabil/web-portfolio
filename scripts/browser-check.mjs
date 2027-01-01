import { spawn } from 'node:child_process'
import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import assert from 'node:assert/strict'

const root = process.cwd()
const output = path.join(root, '.superpowers/portfolio-rebuild')
const profile = path.join(os.tmpdir(), `portfolio-browser-${Date.now()}`)
mkdirSync(profile, { recursive: true })
const executable = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync)
if (!executable) throw new Error('No installed Chromium browser found')
const base = process.env.PORTFOLIO_TEST_URL ?? 'http://127.0.0.1:4317'
const browser = spawn(executable, ['--headless=new', '--disable-gpu', '--disable-background-networking', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${profile}`, base], { windowsHide: true, stdio: 'ignore' })
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
let socket
let sequence = 0
const pending = new Map()
const errors = []
async function until(fn, message) {
  const deadline = Date.now() + 20000
  while (Date.now() < deadline) { if (await fn()) return; await sleep(100) }
  throw new Error(`Timed out: ${message}`)
}
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout ${method}`)) }, 20000)
    pending.set(id, { resolve: value => { clearTimeout(timer); resolve(value) }, reject })
    socket.send(JSON.stringify({ id, method, params }))
  })
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text)
  return result.result.value
}
async function ready() { await until(() => evaluate(`Boolean(document.querySelector('.site-header')) && document.readyState === 'complete'`), 'page ready'); await evaluate('document.fonts.ready.then(() => true)'); await sleep(150) }
async function screenshot(name) { const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }); writeFileSync(path.join(output, name), Buffer.from(result.data, 'base64')) }
try {
  await until(() => existsSync(path.join(profile, 'DevToolsActivePort')), 'browser start')
  const port = readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim()
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()
  const target = targets.find(t => t.type === 'page')
  socket = new WebSocket(target.webSocketDebuggerUrl)
  socket.addEventListener('message', event => {
    const data = JSON.parse(event.data)
    if (data.id && pending.has(data.id)) { const waiter = pending.get(data.id); pending.delete(data.id); data.error ? waiter.reject(new Error(data.error.message)) : waiter.resolve(data.result) }
    if (data.method === 'Runtime.exceptionThrown') errors.push(data.params.exceptionDetails.text)
  })
  await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }))
  await send('Runtime.enable'); await send('Page.enable')
  await send('Network.enable'); await send('Network.setCacheDisabled', { cacheDisabled: true })
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__vitals={lcp:0,cls:0};new PerformanceObserver(l=>{for(const e of l.getEntries())window.__vitals.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__vitals.cls+=e.value}).observe({type:'layout-shift',buffered:true})` })
  await send('Page.reload', { ignoreCache: true }); await sleep(100)
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
  await ready()
  await screenshot('desktop.png')
  assert.equal(await evaluate(`document.querySelectorAll('.spotlight').length`), 2)
  assert.equal(await evaluate(`document.querySelectorAll('.tool-chip').length`), 20)
  assert.ok(await evaluate(`document.querySelector('.education-logo')?.naturalWidth > 0`), 'IPB logo loaded')
  assert.equal(await evaluate(`document.querySelectorAll('#experience .experience-item:not(.experience-opportunity)').length`), 1)
  assert.equal(await evaluate(`document.querySelectorAll('#experience .experience-opportunity').length`), 1)
  assert.equal(await evaluate(`document.querySelectorAll('.rail-controls').length`), 0)
  assert.ok(await evaluate(`Boolean(document.querySelector('#tools #credentials-track'))`))
  assert.equal(await evaluate(`document.querySelector('#experience #credentials-track')`), null)
  assert.ok(await evaluate(`document.querySelector('.brand').textContent.includes('Alden Nabil Wibowo Effendy')`))
  assert.ok(await evaluate(`document.querySelector('#experience').innerText.includes('BRIN') && document.querySelector('#experience').innerText.includes('Open to Opportunities') && !document.querySelector('#experience').innerText.includes('DEKA') && !document.querySelector('#experience').innerText.includes('FinSight')`))
  assert.ok(await evaluate(`!document.querySelector('#experience').innerText.includes('Applied data science and data engineering internship experience.') && !document.querySelector('#experience').innerText.includes('View activities')`), 'experience subtitle and view activities link removed')
  assert.ok(await evaluate(`document.querySelector('#experience .experience-media img')?.naturalWidth > 0`), 'BRIN sneak peek photo loaded')
  assert.ok(await evaluate(`document.querySelectorAll('#experience .media-carousel-slide').length >= 3`), 'BRIN carousel has >= 3 slides')
  await evaluate(`document.querySelector('#experience .media-carousel-next').click()`)
  await until(() => evaluate(`document.querySelector('#experience .media-carousel-counter')?.textContent.trim() === '2 / 3'`), 'BRIN carousel advances to slide 2')
  assert.ok(await evaluate(`document.querySelector('#credentials-track').scrollWidth>document.querySelector('#credentials-track').clientWidth`), 'credentials scroll locally')
  assert.ok(await evaluate(`Boolean(document.querySelector('[role="scrollbar"]'))`), 'single full-width scrollbar present')

  const coldMetrics=await evaluate(`({vitals:window.__vitals,resources:performance.getEntriesByType('resource').map(r=>({name:r.name.split('/').pop(),bytes:r.transferSize})),domContentLoaded:performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd})`)
  writeFileSync(path.join(output,'browser-metrics.json'),JSON.stringify(coldMetrics,null,2))

  await evaluate(`document.querySelector('#experience').scrollIntoView()`); await sleep(150); await screenshot('experience.png')
  await evaluate(`document.querySelector('#tools').scrollIntoView()`); await sleep(150); await screenshot('tools.png')
  await evaluate(`document.querySelector('.credentials').scrollIntoView()`); await sleep(150); await screenshot('credentials.png')
  await evaluate(`document.querySelector('#projects').scrollIntoView()`); await sleep(150); await screenshot('featured.png')

  // Test responsive widths with zero horizontal overflow
  for (const width of [320, 375, 720, 721, 768, 820, 821, 1024, 1440]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width <= 820 })
    await evaluate(`window.scrollTo(0, 0)`); await sleep(100)
    assert.ok(await evaluate(`document.documentElement.scrollWidth <= innerWidth`), `horizontal overflow at ${width}`)
    if (width <= 820) {
      await evaluate(`document.querySelector('.nav-toggle').click()`)
      await until(() => evaluate(`document.querySelector('nav').offsetHeight>0`), 'mobile menu opens')
      assert.ok(await evaluate(`[...document.querySelectorAll('nav a, .language-switch a')].every(a => a.offsetHeight>=44 && a.getBoundingClientRect().right<=innerWidth)`))
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape' })
      await until(() => evaluate(`document.activeElement.matches('.nav-toggle') && !document.querySelector('nav').offsetHeight`), 'escape restores focus')
    }
    if (width === 375) {
      await screenshot('mobile.png')
      await evaluate(`document.querySelector('.language-switch a[lang=id]').click()`); await until(() => evaluate(`document.documentElement.lang==='id'`), 'mobile language')
      assert.ok(await evaluate(`document.documentElement.scrollWidth <= innerWidth`), 'Indonesian overflow at 375px')
      await screenshot('mobile-id.png')
      await evaluate(`document.querySelector('.language-switch a[lang=en]').click()`); await until(() => evaluate(`document.documentElement.lang==='en'`), 'restore English')
    }
  }

  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })

  // Test interactive Unique Intersection Venn diagram and subtitle cleanup
  assert.ok(await evaluate(`!document.querySelector('#tools').innerText.includes('Languages, libraries, and software')`), 'tools subtitle removed')
  assert.equal(await evaluate(`document.querySelectorAll('.venn-svg [data-pillar]').length`), 4)
  await evaluate(`document.querySelector('.venn-svg [data-pillar="data-ml-engineering"]').dispatchEvent(new MouseEvent('click', { bubbles: true }))`)
  await until(() => evaluate(`document.querySelector('.intersection-detail-card h4')?.textContent.includes('Data and ML Engineering')`), 'Venn pillar click updates panel')
  assert.ok(await evaluate(`document.querySelector('.intersection-project-list').innerText.includes('FinSight')`), 'Data and ML Engineering shows FinSight')
  await evaluate(`document.querySelector('.venn-svg [data-pillar="intersection"]').dispatchEvent(new MouseEvent('click', { bubbles: true }))`)
  await until(() => evaluate(`document.querySelector('.intersection-detail-card h4')?.textContent.includes('Applied Data Science')`), 'Venn center click restores intersection')

  // Test subskill dialog lifecycle
  await evaluate(`document.querySelector('[data-subskill=forecasting]').focus();document.querySelector('[data-subskill=forecasting]').click()`)
  await until(() => evaluate(`Boolean(document.querySelector('.subskill-dialog[open]'))`), 'subskill popup opens')
  assert.equal(await evaluate(`document.querySelectorAll('.subskill-projects li').length`), 1)
  assert.ok(await evaluate(`document.querySelector('.subskill-dialog').innerText.includes('Rice Price')`))
  assert.equal(await evaluate(`document.body.style.overflow`), 'hidden')
  await screenshot('subskill-dialog.png')
  await send('Input.dispatchKeyEvent', { type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27 })
  await send('Input.dispatchKeyEvent', { type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27 })
  await until(() => evaluate(`!document.querySelector('.subskill-dialog')`), 'Escape closes popup')
  assert.ok(await evaluate(`document.activeElement===document.querySelector('[data-subskill=forecasting]')`), 'popup restores trigger focus')

  // Test dedicated Projects page and 5 category filters
  await evaluate(`document.querySelector('.site-header nav a[href*="page=projects"]').click()`)
  await until(() => evaluate(`Boolean(document.querySelector('#projects-page-title'))`), 'projects page opens')
  assert.equal(await evaluate(`document.querySelectorAll('.category-card').length`), 5)
  assert.ok(await evaluate(`document.querySelector('.category-card').getBoundingClientRect().height <= 48`), 'project filter pills are compact')
  assert.equal(await evaluate(`document.querySelectorAll('.projects-catalog-grid .archive-card').length`), 22)
  await screenshot('projects-page.png')
  for (const [category, count] of [['data-science',5],['statistics-risk',7],['bi-systems',6],['others',4],['all',22]]) {
    await evaluate(`document.querySelector('[data-category="${category}"]').click()`)
    await until(() => evaluate(`document.querySelectorAll('.projects-catalog-grid .archive-card').length===${count}`), `category ${category}`)
  }

  // Test CaseStudyView with cover image beside title
  await evaluate(`document.querySelector('.projects-catalog-grid .archive-card a[href*="project=commodity-ts"]').click()`)
  await until(() => evaluate(`Boolean(document.querySelector('.case-study h1'))`), 'case study opens')
  assert.ok(await evaluate(`Boolean(document.querySelector('.case-header-grid .case-cover-figure img'))`), 'cover image sits in header grid')
  assert.ok(await evaluate(`Boolean(document.querySelector('.case-summary-strip'))`), 'executive summary strip present')
  await screenshot('case-study.png')

  // Test Activities page (single-column chronological timeline with TA first)
  await evaluate(`document.querySelector('.site-header nav a[href*="page=activities"]').click()`)
  await until(() => evaluate(`Boolean(document.querySelector('#activities-page-title'))`), 'activities page opens')
  await sleep(200)
  assert.equal(await evaluate(`document.querySelectorAll('.activity-item').length`), 6)
  assert.ok(await evaluate(`document.querySelector('.activity-item').innerText.includes('Teaching Assistant')`), 'TA is first on Activities page')
  assert.ok(await evaluate(`Boolean(document.querySelector('.activity-media')) && Boolean(document.querySelector('.activity-description'))`), 'activity media slot and description present')
  assert.equal(await evaluate(`document.querySelector('[data-activity-id="fesma"] .activity-media')`), null, 'fesma has no photo slot')
  assert.ok(await evaluate(`document.querySelectorAll('[data-activity-id="gsb"] .media-carousel-slide').length >= 3`), 'GSB carousel has >= 3 slides')
  assert.ok(await evaluate(`document.querySelectorAll('.activity-media img').length < 15`), 'inactive photos deferred')
  assert.ok(await evaluate(`!document.querySelector('#experience')`), 'home unmounted')
  for (const id of await evaluate(`[...document.querySelectorAll('[data-activity-id]')].filter(el=>el.querySelector('.media-carousel')).map(el=>el.dataset.activityId)`)) {
    const selector = '[data-activity-id="' + id + '"]'
    await evaluate(`document.querySelector('${selector} .media-carousel').scrollIntoView({block:'center'})`)
    const count = await evaluate(`document.querySelectorAll('${selector} .media-carousel-slide').length`)
    for (let i = 0; i < count; i++) {
      await evaluate(`document.querySelectorAll('${selector} .media-carousel-dots button')[${i}]?.click()`)
      await until(() => evaluate(`(() => {
        const track = document.querySelector('${selector} .media-carousel-track')
        const img = track.children[${i}].querySelector('img')
        return img?.naturalWidth > 0 && Math.abs(track.scrollLeft-track.clientWidth*${i}) < 2
      })()`), id + ' photo ' + i)
    }
  }
  await evaluate(`document.querySelector('[data-activity-id="gsb"] .media-carousel-dots button').click()`)
  await until(() => evaluate(`document.querySelector('[data-activity-id="gsb"] .media-carousel-track').scrollLeft===0`), 'return to first slide')
  await evaluate(`document.querySelector('[data-activity-id="gsb"] .media-carousel-next').click()`)
  await until(() => evaluate(`document.querySelector('[data-activity-id="gsb"] .media-carousel-counter')?.textContent.trim() === '2 / 4'`), 'GSB carousel advances to slide 2')
  assert.ok(await evaluate(`(() => { const items = [...document.querySelectorAll('.activity-item')].map(el => el.getBoundingClientRect()); return items[1].top >= items[0].bottom - 4 && Math.abs(items[1].left - items[0].left) < 4 })()`), 'activities stack in single column')
  await screenshot('activities-page.png')

  // Test Blog page
  await evaluate(`document.querySelector('.site-header nav a[href*="page=blog"]').click()`)
  await until(() => evaluate(`Boolean(document.querySelector('#blog-page-title'))`), 'blog page opens')
  await sleep(200)
  assert.ok(await evaluate(`Boolean(document.querySelector('.blog-empty-card'))`))
  await screenshot('blog-page.png')

  // Check cold navigation without any hidden home media.
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true })
  await send('Page.navigate', { url: base + '/?page=projects&lang=id' })
  await until(() => evaluate(`document.querySelector('.category-select')?.offsetHeight >= 44`), 'compact category picker')
  await ready()
  assert.ok(await evaluate(`!performance.getEntriesByType('resource').some(r => /portrait.jpg|brin-|ProjectDetails-/.test(r.name))`), 'no hidden photos or detail chunk')
  await evaluate(`(() => {
    const picker = document.querySelector('.category-select')
    picker.value = 'bi-systems'
    picker.dispatchEvent(new Event('change', { bubbles: true }))
  })()`)
  await until(() => evaluate(`document.querySelectorAll('.archive-card').length === 6`), 'mobile filter')
  await evaluate(`document.querySelectorAll('.archive-image-link')[3].scrollIntoView()`)
  const catalogY = await evaluate('scrollY')
  await evaluate(`document.querySelectorAll('.archive-image-link')[3].click()`)
  await until(() => evaluate(`Boolean(document.querySelector('.case-back'))`), 'mobile case')
  await evaluate(`document.querySelector('.case-back').click()`)
  await until(() => evaluate(`document.querySelector('.category-select')?.value === 'bi-systems' && Math.abs(scrollY - ${catalogY}) < 3`), 'filter and scroll restored')
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })

  // Test invalid project and Indonesian case study
  await send('Page.navigate', { url: `${base}/?project=missing&lang=id` })
  await until(() => evaluate(`Boolean(document.querySelector('.not-found'))`), 'invalid case')
  await send('Page.navigate', { url: `${base}/?project=commodity-ts&lang=id` })
  await until(() => evaluate(`Boolean(document.querySelector('.case-copy[lang=id]'))`), 'Indonesian case study')
  assert.equal(await evaluate(`document.querySelectorAll('.case-study .translation-note, .case-copy[lang=en]').length`), 0)

  // Test clipboard success/failure on Home Contact band
  await send('Page.navigate', { url: `${base}/?lang=en#contact` }); await ready()
  await evaluate(`Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw new Error('denied')}},configurable:true})`)
  await evaluate(`document.querySelector('.copy-row button').click()`)
  await until(() => evaluate(`document.querySelector('.copy-row [role=status]').textContent.includes('Could not copy')`), 'clipboard failure')
  await evaluate(`Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{}},configurable:true})`)
  await evaluate(`document.querySelector('.copy-row button').click()`)
  await until(() => evaluate(`document.querySelector('.copy-row [role=status]').textContent==='Email copied.'`), 'clipboard success')
  assert.deepEqual(errors, [], 'browser runtime errors')
  console.log('Browser checks passed: multi-page Home/Projects/Activities/Blog/CaseStudy, BRIN Work Experience, 6 chronological Activities (TA first, 1-col), 20 tool logos, single full-width scrollbar, 2 featured projects, 5 category filters (22 projects), cover beside title in CaseStudyView, subskill dialog, mobile EN-ID, localized case study, and clipboard states.')
} finally {
  if (socket?.readyState === WebSocket.OPEN) { await send('Browser.close').catch(() => {}); socket.close() }
  browser.kill()
}
