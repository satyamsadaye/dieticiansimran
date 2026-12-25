'use client'

import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, Play, type LucideProps } from 'lucide-react'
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
    <section className="relative mx-auto w-full max-w-4xl" aria-labelledby="instagram-carousel-title">
      <div className="mb-7 flex items-end justify-between gap-4 text-left">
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
        className="instagram-carousel-track no-scrollbar flex gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain touch-pan-x focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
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
              className="group/card w-52 shrink-0 overflow-hidden rounded-[1.5rem] bg-card shadow-[0_18px_40px_-28px_rgba(39,66,48,0.55)] ring-1 ring-border transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_54px_-22px_rgba(39,66,48,0.6)] hover:ring-2 hover:ring-primary/35"
            >
              <div className="relative aspect-[7/10] overflow-hidden bg-secondary">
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
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
                  <span className="pointer-events-none absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow-lg backdrop-blur-sm transition duration-300 group-hover:scale-110" aria-hidden="true">
                    <Play size={17} fill="currentColor" />
                  </span>
                </a>
                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-10 items-center gap-1.5 bg-gradient-to-b from-black/55 to-transparent px-2.5" aria-hidden="true">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white/90 text-primary">
                    <InstagramIcon size={11} />
                  </span>
                  <span className="truncate text-[0.68rem] font-semibold text-white drop-shadow">dietician_simran_kumawat</span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 p-2.5">
                <span className="rounded-full bg-secondary px-2.5 py-1 text-[0.68rem] font-semibold text-secondary-foreground">{post.kind}</span>
                <a href={postUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[0.68rem] font-semibold text-primary underline-offset-4 hover:underline">
                  View post <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
