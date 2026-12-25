'use client'

import { useEffect, useRef, useState } from 'react'
import { Play, Pause } from 'lucide-react'

/**
 * Portrait intro video note.
 *
 * Keeps the original card frame, gradient, overlay text and play badge from
 * the static thumbnail version. The video is muted and starts playing on its
 * own after a short delay, plays once, then falls back to the original
 * thumbnail until the page is refreshed.
 */
export function IntroVideoNote() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Autoplay after 2 seconds, muted so browsers allow it without a gesture.
    const timer = window.setTimeout(() => {
      video.muted = true
      const attempt = video.play()
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch(() => {
          // Autoplay blocked (e.g. battery saver): leave the poster frame up.
        })
      }
    }, 2000)

    return () => window.clearTimeout(timer)
  }, [])

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video || ended) return
    if (video.paused) {
      video.muted = false
      video.play().catch(() => {
        video.muted = true
        video.play().catch(() => {})
      })
    } else {
      video.pause()
    }
  }

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-secondary min-[900px]:aspect-auto min-[900px]:h-full">
      {!ended && (
        <video
          ref={videoRef}
          src="/images/simran-note.mp4"
          poster="/images/simran-welcome-frame.png"
          playsInline
          muted
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover object-center"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false)
            setEnded(true)
          }}
        />
      )}

      {/* After the video ends, show the original thumbnail again. */}
      {ended && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/simran-welcome-frame.png"
          alt="Simran at her desk, smiling as she writes in a notebook"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Same gradient as the thumbnail version, so the text stays legible. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-foreground/10" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 text-left text-white">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">A little note from me</p>
          <p className="mt-1 whitespace-nowrap font-sans text-sm font-semibold">Let&apos;s make this yours. 🌻</p>
        </div>
      </div>

      <button
        type="button"
        onClick={togglePlayback}
        disabled={ended}
        aria-label={playing ? 'Pause the note from Simran' : 'Play the note from Simran'}
        className="absolute right-3 top-3 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/20 text-white backdrop-blur transition hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 disabled:cursor-default disabled:hover:bg-white/20"
      >
        {playing ? (
          <Pause size={19} fill="currentColor" />
        ) : (
          <Play size={19} fill="currentColor" className="ml-0.5" />
        )}
      </button>
    </div>
  )
}
