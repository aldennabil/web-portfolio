import { Locale, PageView } from '../types'

export function parseLocation(search: string, preference: Locale = 'en') {
  const params = new URLSearchParams(search)
  const lang = params.get('lang')
  const rawPage = params.get('page')
  const page: PageView =
    rawPage === 'projects' || rawPage === 'activities' || rawPage === 'blog'
      ? rawPage
      : 'home'
  return {
    lang: lang === 'en' || lang === 'id' ? lang : preference,
    page,
    projectId: params.get('project'),
    postSlug: params.get('post'),
  }
}

export function locationHref(
  search: string,
  change: {
    lang?: Locale
    page?: PageView | null
    projectId?: string | null
    postSlug?: string | null
  },
) {
  const params = new URLSearchParams(search)
  if (change.lang) params.set('lang', change.lang)
  if (change.page === null || change.page === 'home') params.delete('page')
  else if (change.page !== undefined) params.set('page', change.page)
  if (change.projectId === null) params.delete('project')
  else if (change.projectId !== undefined) {
    params.set('project', change.projectId)
  }
  if (change.postSlug === null) params.delete('post')
  else if (change.postSlug !== undefined) {
    params.set('post', change.postSlug)
  }
  return params.size ? `?${params.toString()}` : ''
}
