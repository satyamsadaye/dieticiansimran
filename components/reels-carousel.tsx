'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import type { CSSProperties, MouseEvent as ReactMouseEvent } from 'react'

// Position the strip before the first paint (client only, so SSR doesn't warn).
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect
import { ArrowLeft, ArrowRight, type LucideProps } from 'lucide-react'
import { Button } from '@/components/ui/button'

function InstagramIcon({ size = 24, ...props }: LucideProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

const instagramPosts = [
  {
    kind: 'Reel',
    slug: 'reel/DeMtKuAvA4Z',
    thumbnail: '/images/instagram/reels/reel-1.jpg?v=4',
    label: 'Instagram Reel one by Simran Kumawat',
  },
  {
    kind: 'Post',
    slug: 'p/Df4_PlxD_Nt',
    thumbnail: '/images/instagram/reels/reel-2.jpg?v=4',
    label: 'Instagram post by Simran Kumawat',
  },
  {
    kind: 'Reel',
    slug: 'reel/DcblrXOP25_',
    thumbnail: '/images/instagram/reels/reel-3.jpg?v=4',
    label: 'Instagram Reel two by Simran Kumawat',
  },
  {
    kind: 'Reel',
    slug: 'reel/DdCOMxDoFc5',
    thumbnail: '/images/instagram/reels/reel-4.jpg?v=4',
    label: 'Instagram Reel three by Simran Kumawat',
  },
  {
    kind: 'Reel',
    slug: 'reel/DbA7Gnpox3F',
    thumbnail: '/images/instagram/reels/reel-5.jpg?v=4',
    label: 'Instagram Reel four by Simran Kumawat',
  },
  {
    kind: 'Reel',
    slug: 'reel/DbjED6goIK7',
    thumbnail: '/images/instagram/reels/reel-6.jpg?v=4',
    label: 'Instagram Reel five by Simran Kumawat',
  },
]

const POST_COUNT = instagramPosts.length
// First card of the second copy sits centred on load, so the strip can loop both ways.
const INITIAL_INDEX = POST_COUNT
const carouselPosts = [...instagramPosts, ...instagramPosts]
const STEP_INTERVAL = 5000
const IDLE_RECENTER_MS = 180

type Depth = { scale: number; opacity: number; rotate: number; z: number }

// Upright row: the centered card is full size and gets the phone frame;
// neighbours step back, fade out toward the edges, and tilt slightly to their own side.
function depthFor(offset: number): Depth {
  const distance = Math.abs(offset)
  const direction = offset === 0 ? 0 : offset > 0 ? 1 : -1
  let scale: number
  let opacity: number
  let rotate: number

  if (distance === 0) {
    scale = 1
    opacity = 1
    rotate = 0
  } else if (distance <= 1) {
    scale = 1 - 0.1 * distance
    opacity = 1
    rotate = direction * 4 * distance
  } else if (distance <= 2) {
    scale = 0.9 - 0.08 * (distance - 1)
    opacity = 0.95 - 0.2 * (distance - 1)
    rotate = direction * (4 + (distance - 1) * 3)
  } else if (distance <= 3) {
    scale = 0.82 - 0.06 * (distance - 2)
    opacity = 0.75 - 0.25 * (distance - 2)
    rotate = direction * (7 + (distance - 2) * 2)
  } else {
    scale = 0.76
    opacity = Math.max(0, 0.5 - (distance - 3) * 0.3)
    rotate = direction * 9
  }

  return { scale, opacity, rotate, z: Math.max(1, Math.round(40 - distance * 10)) }
}

export function InstagramReelsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const goRef = useRef<(direction: -1 | 1) => void>(() => {})
  const focusCardRef = useRef<(index: number) => void>(() => {})
  const hoveringRef = useRef(false)
  const focusedRef = useRef(false)
  const touchingRef = useRef(false)
  const resumeAtRef = useRef(0)

  // Centre the middle card before the first paint, without an inline <script>.
  // React 19 does not run a script rendered inside a client component and warns
  // about it; a layout effect runs after commit but before the browser paints.
  useIsomorphicLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const card = track.children[INITIAL_INDEX] as HTMLElement | undefined
    if (!card) return
    const trackRect = track.getBoundingClientRect()
    const cardRect = card.getBoundingClientRect()
    if (!trackRect.width || !cardRect.width) return
    track.style.scrollSnapType = 'none'
    track.scrollLeft = Math.max(
      0,
      track.scrollLeft + cardRect.left + cardRect.width / 2 - (trackRect.left + track.clientWidth / 2),
    )
    void track.offsetWidth
    track.style.scrollSnapType = ''
  }, [])

  useIsomorphicLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const items = Array.from(track.children) as HTMLElement[]
    if (items.length === 0) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let nearest = INITIAL_INDEX
    let idleTimer = 0

    const update = () => {
      const centerX = track.getBoundingClientRect().left + track.clientWidth / 2
      const offsets: number[] = []
      let bestIndex = nearest
      let bestAbs = Infinity

      for (let i = 0; i < items.length; i++) {
        const rect = items[i].getBoundingClientRect()
        const width = items[i].offsetWidth || 1
        const offset = (rect.left + rect.width / 2 - centerX) / width
        offsets.push(offset)
        const abs = Math.abs(offset)
        if (abs < bestAbs) {
          bestAbs = abs
          bestIndex = i
        }
      }

      nearest = bestIndex
      for (let i = 0; i < items.length; i++) {
        const item = items[i]
        const depth = depthFor(offsets[i])
        item.style.setProperty('--s', depth.scale.toFixed(4))
        item.style.setProperty('--o', depth.opacity.toFixed(3))
        item.style.setProperty('--r', `${depth.rotate.toFixed(2)}deg`)
        item.style.zIndex = String(depth.z)
        item.classList.toggle('is-center', i === bestIndex)
      }
    }

    const scrollToIndex = (index: number, behavior: ScrollBehavior) => {
      const item = items[Math.min(items.length - 1, Math.max(0, index))]
      const left = item.offsetLeft + item.offsetWidth / 2 - track.clientWidth / 2
      track.scrollTo({ left, behavior: reduceMotion ? 'auto' : behavior })
    }

    // Jump the strip by a whole loop while keeping the same card centred, so the scroll never hits an end.
    const shiftCenter = (shift: number) => {
      const from = items[nearest]
      const to = items[nearest + shift]
      if (!from || !to) return
      track.scrollLeft += to.offsetLeft - from.offsetLeft
      update()
    }

    const go = (direction: -1 | 1) => {
      resumeAtRef.current = performance.now() + STEP_INTERVAL
      if (nearest > items.length - 4) shiftCenter(-POST_COUNT)
      else if (nearest < 3) shiftCenter(POST_COUNT)
      scrollToIndex(nearest + direction, 'smooth')
    }

    const focusCard = (index: number) => {
      let delta = (((index - nearest) % POST_COUNT) + POST_COUNT) % POST_COUNT
      if (delta > POST_COUNT / 2) delta -= POST_COUNT
      if (delta === 0) return
      resumeAtRef.current = performance.now() + STEP_INTERVAL
      scrollToIndex(nearest + delta, 'smooth')
    }

    goRef.current = go
    focusCardRef.current = focusCard

    // Centre a card by measuring real geometry (rects), not offsetLeft — offsetLeft is
    // relative to the offsetParent and reads 0 before the stylesheet has laid the strip out.
    // Returns false when the cards have no width yet, so callers can retry.
    const centerOn = (index: number) => {
      const item = items[Math.min(items.length - 1, Math.max(0, index))]
      if (!item || !item.offsetWidth || !track.clientWidth) return false
      const trackRect = track.getBoundingClientRect()
      const itemRect = item.getBoundingClientRect()
      const delta = itemRect.left + itemRect.width / 2 - (trackRect.left + track.clientWidth / 2)
      const target = Math.max(0, track.scrollLeft + delta)
      // Snap is suspended for the jump, otherwise the browser snaps back to the first
      // card and the strip opens at the start.
      track.style.scrollSnapType = 'none'
      track.scrollLeft = target
      void track.offsetWidth
      track.style.scrollSnapType = ''
      return true
    }

    // Keep re-asserting the centre for a few frames until the layout is stable, so a
    // late stylesheet, font swap or image decode can never leave it off-centre.
    // Stops the moment the visitor touches the strip, so it never fights a scroll.
    let settleUntil = performance.now() + 1200
    let settleRaf = 0
    let settled = false
    const settle = () => {
      if (settled || performance.now() > settleUntil) return
      if (centerOn(INITIAL_INDEX)) update()
      settleRaf = requestAnimationFrame(settle)
    }
    const stopSettle = () => {
      settled = true
      cancelAnimationFrame(settleRaf)
    }
    track.addEventListener('pointerdown', stopSettle, { passive: true })
    track.addEventListener('touchstart', stopSettle, { passive: true })
    track.addEventListener('wheel', stopSettle, { passive: true })

    centerOn(INITIAL_INDEX)
    update()
    settleRaf = requestAnimationFrame(settle)

    // Re-centre once web fonts / images settle the layout, so the card is never left off-centre.
    const recenter = () => {
      if (centerOn(nearest)) update()
    }
    if (document.readyState === 'complete') recenter()
    else window.addEventListener('load', recenter, { once: true })
    document.fonts?.ready.then(recenter).catch(() => {})

    const onScroll = () => {
      update()
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => {
        if (nearest > items.length - 4) shiftCenter(-POST_COUNT)
        else if (nearest < 3) shiftCenter(POST_COUNT)
      }, IDLE_RECENTER_MS)
    }
    track.addEventListener('scroll', onScroll, { passive: true })

    const resizeObserver = new ResizeObserver(() => {
      centerOn(nearest)
      update()
    })
    resizeObserver.observe(track)

    let inView = true
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
      },
      { threshold: 0.05 },
    )
    visibilityObserver.observe(track)

    let rafId = 0
    let lastStepAt = performance.now()
    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick)
      const paused =
        !inView ||
        hoveringRef.current ||
        focusedRef.current ||
        touchingRef.current ||
        now < resumeAtRef.current ||
        reduceMotion
      if (paused) {
        lastStepAt = now
        return
      }
      if (now - lastStepAt < STEP_INTERVAL) return
      lastStepAt = now
      go(1)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      cancelAnimationFrame(settleRaf)
      window.clearTimeout(idleTimer)
      window.removeEventListener('load', recenter)
      track.removeEventListener('pointerdown', stopSettle)
      track.removeEventListener('touchstart', stopSettle)
      track.removeEventListener('wheel', stopSettle)
      track.removeEventListener('scroll', onScroll)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [])

  const handleCardClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    const card = event.currentTarget.closest<HTMLElement>('[data-reel-card]')
    if (!card || card.classList.contains('is-center')) return
    event.preventDefault()
    const index = Number(card.dataset.reelIndex)
    if (Number.isFinite(index)) focusCardRef.current(index)
  }

  return (
    <section className="relative mx-auto w-full max-w-5xl" aria-labelledby="instagram-carousel-title">
      <div className="mb-3 flex items-end justify-between gap-4 text-left sm:mb-4">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-primary shadow-[0_8px_20px_-16px_rgba(39,66,48,0.6)] backdrop-blur">
            <span className="flex size-5 items-center justify-center rounded-full bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white">
              <InstagramIcon size={11} aria-hidden="true" />
            </span>
            A little more from me
          </p>
          <h2 id="instagram-carousel-title" className="mt-2.5 font-sans text-3xl font-bold tracking-tight sm:text-4xl">
            From my <span className="bg-gradient-to-r from-primary via-[oklch(0.48_0.1_145)] to-[oklch(0.66_0.13_125)] bg-clip-text font-serif italic text-transparent">Instagram</span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">Small habits, everyday food, and a few things I get asked a lot.</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button type="button" variant="outline" size="icon-lg" aria-label="Previous Instagram reel" aria-controls="instagram-reels-track" onClick={() => goRef.current(-1)}>
            <ArrowLeft aria-hidden="true" />
          </Button>
          <Button type="button" variant="outline" size="icon-lg" aria-label="Next Instagram reel" aria-controls="instagram-reels-track" onClick={() => goRef.current(1)}>
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div
        id="instagram-reels-track"
        ref={trackRef}
        className="reels-track no-scrollbar relative flex w-full snap-x snap-mandatory items-end overflow-x-auto overflow-y-hidden overscroll-x-contain touch-pan-x pb-10 pt-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:pb-12"
        role="region"
        aria-roledescription="carousel"
        aria-label="Instagram reels"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            goRef.current(-1)
          } else if (event.key === 'ArrowRight') {
            event.preventDefault()
            goRef.current(1)
          }
        }}
        onMouseEnter={() => {
          hoveringRef.current = true
        }}
        onMouseLeave={() => {
          hoveringRef.current = false
        }}
        onFocus={() => {
          focusedRef.current = true
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            focusedRef.current = false
          }
        }}
        onTouchStart={() => {
          touchingRef.current = true
        }}
        onTouchEnd={() => {
          touchingRef.current = false
          resumeAtRef.current = performance.now() + STEP_INTERVAL
        }}
        onTouchCancel={() => {
          touchingRef.current = false
          resumeAtRef.current = performance.now() + STEP_INTERVAL
        }}
      >
        {carouselPosts.map((post, index) => {
          const postUrl = `https://www.instagram.com/${post.slug}/`
          const initialDepth = depthFor(index - INITIAL_INDEX)

          return (
            <article
              key={`${post.slug}-${index < POST_COUNT ? 'a' : 'b'}`}
              data-reel-card
              data-reel-index={index}
              className={`reel-card group ${index === INITIAL_INDEX ? 'is-center' : ''}`}
              style={{ '--s': initialDepth.scale, '--o': initialDepth.opacity, '--r': `${initialDepth.rotate}deg`, zIndex: initialDepth.z } as CSSProperties}
            >
              <span aria-hidden="true" className="reel-frame" />
              <a
                href={postUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={post.label}
                onClick={handleCardClick}
                className="reel-screen group/screen"
              >
                <img
                  src={post.thumbnail}
                  alt={post.label}
                  loading={Math.abs(index - INITIAL_INDEX) <= 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className="pointer-events-none absolute inset-0 size-full object-cover"
                />
                <span aria-hidden="true" className="reel-phone-ui">
                  <span className="reel-island" />
                </span>
              </a>
            </article>
          )
        })}
      </div>
    </section>
  )
}
