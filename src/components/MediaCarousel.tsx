import { MouseEvent, PointerEvent, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Locale, MediaSlide } from '../types'

function scrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

export function MediaCarousel({
  slides,
  label,
  lang,
  className,
}: {
  slides: MediaSlide[]
  label: string
  lang: Locale
  className?: string
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ startX: number; startScroll: number; moved: boolean } | null>(null)
  const [index, setIndex] = useState(0)
  const [interacted, setInteracted] = useState(false)
  const [dragging, setDragging] = useState(false)

  if (slides.length === 0) return null

  const hasMultiple = slides.length > 1

  const goTo = (nextIndex: number) => {
    const wrapped = (nextIndex + slides.length) % slides.length
    setInteracted(true)
    setIndex(wrapped)
    const track = trackRef.current
    if (track) {
      track.scrollTo({
        left: wrapped * track.clientWidth,
        behavior: scrollBehavior(),
      })
    }
  }

  const handleScroll = () => {
    const track = trackRef.current
    if (!track || track.clientWidth === 0) return
    const current = Math.round(track.scrollLeft / track.clientWidth)
    const clamped = Math.max(0, Math.min(slides.length - 1, current))
    if (clamped !== index) {
      setInteracted(true)
      setIndex(clamped)
    }
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple || event.pointerType !== 'mouse' || event.button !== 0) {
      return
    }
    const track = trackRef.current
    if (!track) return
    dragRef.current = {
      startX: event.clientX,
      startScroll: track.scrollLeft,
      moved: false,
    }
    setDragging(true)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    const track = trackRef.current
    if (!drag || !track) return
    const delta = event.clientX - drag.startX
    if (Math.abs(delta) > 6) {
      drag.moved = true
    }
    track.scrollLeft = drag.startScroll - delta
  }

  const onPointerEnd = () => {
    const drag = dragRef.current
    const track = trackRef.current
    if (drag && track && drag.moved && track.clientWidth > 0) {
      const target = Math.max(
        0,
        Math.min(
          slides.length - 1,
          Math.round(track.scrollLeft / track.clientWidth),
        ),
      )
      setIndex(target)
      track.scrollTo({
        left: target * track.clientWidth,
        behavior: scrollBehavior(),
      })
    }
    setDragging(false)
    if (drag?.moved) {
      window.setTimeout(() => {
        dragRef.current = null
      }, 0)
    } else {
      dragRef.current = null
    }
  }

  const onSlideClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (dragRef.current?.moved) {
      event.preventDefault()
    }
  }

  return (
    <div
      className={`media-carousel${dragging ? ' is-dragging' : ''}${className ? ` ${className}` : ''}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div
        ref={trackRef}
        className={`media-carousel-track${hasMultiple ? ' is-scrollable' : ''}`}
        onScroll={handleScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={onPointerEnd}
      >
        {slides.map((slide, i) => (
          <div className="media-carousel-slide" key={slide.src}>
            <a
              href={slide.src}
              tabIndex={i === index ? 0 : -1}
              target="_blank"
              rel="noreferrer"
              draggable={false}
              onClick={onSlideClick}
              aria-label={lang === 'id' ? slide.altId ?? slide.alt : slide.alt}
            >
              {(i === index || (interacted && Math.abs(i - index) === 1)) && (
                <img
                  src={slide.src}
                  srcSet={slide.srcSet}
                  sizes={slide.src.includes('/activities/')
                    ? '(max-width: 820px) min(360px, 80vw), 280px'
                    : '(max-width: 720px) 85vw, (max-width: 960px) 380px, 320px'}
                  loading={interacted ? 'eager' : 'lazy'}
                  decoding="async"
                  alt={lang === 'id' ? slide.altId ?? slide.alt : slide.alt}
                  draggable={false}
                />
              )}
            </a>
          </div>
        ))}
      </div>

      {hasMultiple && (
        <>
          <button
            type="button"
            className="media-carousel-btn media-carousel-prev"
            onClick={() => goTo(index - 1)}
            aria-label={lang === 'id' ? 'Foto sebelumnya' : 'Previous photo'}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="media-carousel-btn media-carousel-next"
            onClick={() => goTo(index + 1)}
            aria-label={lang === 'id' ? 'Foto berikutnya' : 'Next photo'}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
          <div className="media-carousel-footer">
            <div className="media-carousel-dots" role="group">
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-pressed={i === index}
                  aria-label={
                    lang === 'id'
                      ? `Foto ${i + 1} dari ${slides.length}`
                      : `Photo ${i + 1} of ${slides.length}`
                  }
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <span className="media-carousel-counter">
              {index + 1} / {slides.length}
            </span>
          </div>
        </>
      )}
    </div>
  )
}
