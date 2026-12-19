import {
  KeyboardEvent,
  PointerEvent,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { Locale } from '../types'

export function HorizontalRail({
  id,
  label,
  lang,
  children,
  className = '',
}: {
  id: string
  label: string
  lang: Locale
  children: ReactNode
  className?: string
}) {
  const track = useRef<HTMLDivElement>(null)
  const scrubber = useRef<HTMLDivElement>(null)
  const dragOffset = useRef(0)

  const [progress, setProgress] = useState(0)
  const [thumbRatio, setThumbRatio] = useState(1)
  const [canScroll, setCanScroll] = useState(false)
  const [dragging, setDragging] = useState(false)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
    setCanScroll(maxScroll > 2)
    setProgress(
      maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0,
    )
    setThumbRatio(
      el.scrollWidth > 0
        ? Math.min(1, Math.max(0.12, el.clientWidth / el.scrollWidth))
        : 1,
    )
  }, [])

  useEffect(() => {
    update()
    const observer = new ResizeObserver(update)
    if (track.current) observer.observe(track.current)
    return () => observer.disconnect()
  }, [children, update])

  const scroll = (direction: number) => {
    const el = track.current
    el?.scrollBy({
      left: direction * el.clientWidth * 0.85,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    })
  }

  const scrollToRatio = (ratio: number) => {
    const el = track.current
    if (!el) return
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
    el.scrollLeft = Math.min(1, Math.max(0, ratio)) * maxScroll
    update()
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!canScroll || !scrubber.current) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)

    const rect = scrubber.current.getBoundingClientRect()
    const thumbW = rect.width * thumbRatio
    const travel = Math.max(1, rect.width - thumbW)
    const thumbLeft = rect.left + progress * travel

    if (event.clientX >= thumbLeft && event.clientX <= thumbLeft + thumbW) {
      dragOffset.current = event.clientX - thumbLeft
    } else {
      dragOffset.current = thumbW / 2
      scrollToRatio((event.clientX - rect.left - thumbW / 2) / travel)
    }
    setDragging(true)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging || !scrubber.current || !track.current) return
    const rect = scrubber.current.getBoundingClientRect()
    const thumbW = rect.width * thumbRatio
    const travel = Math.max(1, rect.width - thumbW)
    scrollToRatio((event.clientX - rect.left - dragOffset.current) / travel)
  }

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setDragging(false)
  }

  const handleScrubberKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!canScroll) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scroll(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      scroll(1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      scrollToRatio(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      scrollToRatio(1)
    }
  }

  return (
    <div
      className={`horizontal-rail ${dragging ? 'is-dragging' : ''} ${className}`}
    >
      <div className="rail-toolbar">
        <div
          ref={scrubber}
          className={`rail-scrubber ${!canScroll ? 'is-static' : ''}`}
          role="scrollbar"
          aria-controls={id}
          aria-orientation="horizontal"
          aria-label={
            lang === 'id'
              ? `Penggeser horizontal: ${label}`
              : `Horizontal scrollbar: ${label}`
          }
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          tabIndex={canScroll ? 0 : -1}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onKeyDown={handleScrubberKeyDown}
        >
          <div className="rail-scrubber-track">
            <div
              className="rail-scrubber-thumb"
              style={{
                width: `${thumbRatio * 100}%`,
                transform: `translateX(${progress * ((1 - thumbRatio) / thumbRatio) * 100}%)`,
              }}
            />
          </div>
        </div>
      </div>
      <div
        id={id}
        className="rail-track"
        ref={track}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        onKeyDown={event => {
          if (
            event.target === event.currentTarget &&
            (event.key === 'ArrowRight' || event.key === 'ArrowLeft')
          ) {
            event.preventDefault()
            scroll(event.key === 'ArrowRight' ? 1 : -1)
          }
        }}
      >
        {children}
      </div>
    </div>
  )
}
