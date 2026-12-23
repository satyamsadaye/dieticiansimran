'use client'

import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

const instagramPosts = [
  {
    kind: 'Reel',
    slug: 'reel/DeMtKuAvA4Z',
    thumbnail: '/images/instagram/thumb-1.jpg',
    label: 'Instagram Reel one by Simran Kumawat',
  },
  {
    kind: 'Post',
    slug: 'p/Df4_PlxD_Nt',
    thumbnail: '/images/instagram/thumb-2.jpg',
    label: 'Instagram post by Simran Kumawat',
  },
  {
    kind: 'Reel',
    slug: 'reel/DcblrXOP25_',
    thumbnail: '/images/instagram/thumb-3.jpg',
    label: 'Instagram Reel two by Simran Kumawat',
  },
  {
    kind: 'Reel',
    slug: 'reel/DdCOMxDoFc5',
    thumbnail: '/images/instagram/thumb-4.jpg',
    label: 'Instagram Reel three by Simran Kumawat',
  },
  {
    kind: 'Reel',
    slug: 'reel/DbA7Gnpox3F',
    thumbnail: '/images/instagram/thumb-5.jpg',
    label: 'Instagram Reel four by Simran Kumawat',
  },
  {
    kind: 'Reel',
    slug: 'reel/DbjED6goIK7',
    thumbnail: '/images/instagram/thumb-6.jpg',
    label: 'Instagram Reel five by Simran Kumawat',
  },
]

const POST_COUNT = instagramPosts.length
// Second copy of the posts makes the loop seamless when the first set scrolls out.
const carouselPosts = [...instagramPosts, ...instagramPosts]
// One card hop every 5 seconds, like shuffling a deck.
const STEP_INTERVAL = 5000

function getStepWidth(track: HTMLDivElement) {
  const first = track.children[0] as HTMLElement | undefined
  const second = track.children[1] as HTMLElement | undefined
  return first && second ? second.offsetLeft - first.offsetLeft : 0
}

function getLoopWidth(track: HTMLDivElement) {
  const first = track.children[0] as HTMLElement | undefined
  const clone = track.children[POST_COUNT] as HTMLElement | undefined
  return first && clone ? clone.offsetLeft - first.offsetLeft : 0
}

// Instant one-card jump, wrapping around the duplicated set.
function jumpCards(track: HTMLDivElement, direction: -1 | 1) {
  const step = getStepWidth(track)
  const loopWidth = getLoopWidth(track)
  if (step <= 0 || loopWidth <= 0) return

  let next = track.scrollLeft + direction * step
  if (next >= loopWidth) next -= loopWidth
  else if (next < 0) next += loopWidth
  track.scrollLeft = next
}

export function InstagramReelsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const hoveringRef = useRef(false)
  const focusedRef = useRef(false)
  const touchingRef = useRef(false)
  const resumeAtRef = useRef(0)

  function scrollTrack(direction: -1 | 1) {
    const track = trackRef.current
    if (!track) return
    resumeAtRef.current = performance.now() + STEP_INTERVAL
    jumpCards(track, direction)
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let rafId = 0
    let lastStepAt = performance.now()
    let inView = true

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
      },
      { threshold: 0.05 },
    )
    observer.observe(track)

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick)

      const paused =
        !inView ||
        hoveringRef.current ||
        focusedRef.current ||
        touchingRef.current ||
        now < resumeAtRef.current
      if (paused) {
        lastStepAt = now
        return
      }

      if (now - lastStepAt < STEP_INTERVAL) return
      lastStepAt = now
      jumpCards(track, 1)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [])

  return (
    <section className="mx-auto w-full max-w-3xl" aria-labelledby="instagram-carousel-title">
      <div className="mb-5 flex items-end justify-between gap-4 text-left">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">A little more from me</p>
          <h2 id="instagram-carousel-title" className="mt-1 font-sans text-2xl font-semibold">From my Instagram</h2>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button type="button" variant="outline" size="icon-lg" aria-label="Scroll Instagram posts left" aria-controls="instagram-posts-track" onClick={() => scrollTrack(-1)}>
            <ArrowLeft aria-hidden="true" />
          </Button>
          <Button type="button" variant="outline" size="icon-lg" aria-label="Scroll Instagram posts right" aria-controls="instagram-posts-track" onClick={() => scrollTrack(1)}>
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div
        id="instagram-posts-track"
        ref={trackRef}
        className="instagram-carousel-track no-scrollbar flex gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain touch-pan-x focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        role="region"
        aria-label="Instagram posts carousel"
        aria-roledescription="carousel"
        tabIndex={0}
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

          return (
            <article
              key={`${post.slug}-${index < POST_COUNT ? 'a' : 'b'}`}
              className="w-60 shrink-0 overflow-hidden rounded-3xl border border-border bg-card"
            >
              <div className="relative aspect-[9/16] overflow-hidden bg-secondary">
                <a
                  href={postUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${post.label}: watch on Instagram`}
                  className="group block size-full"
                >
                  <img
                    src={post.thumbnail}
                    alt={post.label}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </a>
                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-14 items-center bg-card px-3" aria-hidden="true">
                  <span className="truncate text-xs font-semibold text-foreground">dietician_simran_kumawat</span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 p-3">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{post.kind}</span>
                <a href={postUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary underline-offset-4 hover:underline">
                  View on Instagram <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
