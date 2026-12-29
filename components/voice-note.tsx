'use client'

import { useEffect, useRef, useState } from 'react'
import { AudioLines, Mic, Play, RotateCcw, Square, Trash2 } from 'lucide-react'

export type VoiceNoteMeta = {
  durationSec: number
  sizeLabel: string
  mime: string
}

const MAX_SECONDS = 120

function fmt(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

function sizeLabelFor(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/**
 * Voice note for a free-text question. Everything stays in the browser: the
 * recording is held as a Blob and only its metadata is reported upward. Nothing
 * is uploaded anywhere, which is why the badge says "available", not "sent".
 */
export function VoiceNote({
  id,
  value,
  onChange,
  placeholder,
  onVoiceChange,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  onVoiceChange?: (meta: VoiceNoteMeta | null) => void
}) {
  const [status, setStatus] = useState<'idle' | 'recording' | 'recorded' | 'denied' | 'unsupported'>('idle')
  const [seconds, setSeconds] = useState(0)
  const [blob, setBlob] = useState<Blob | null>(null)
  const [url, setUrl] = useState<string>('')
  const [error, setError] = useState('')

  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<BlobPart[]>([])
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const startedAtRef = useRef(0)
  const stopRef = useRef<() => void>(() => {})

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  const releaseStream = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
  }

  useEffect(() => {
    return () => {
      clearTimer()
      releaseStream()
      if (url) URL.revokeObjectURL(url)
    }
  }, [url])

  const supported =
    typeof window !== 'undefined' &&
    typeof window.MediaRecorder !== 'undefined' &&
    !!navigator.mediaDevices?.getUserMedia

  const start = async () => {
    setError('')
    if (!supported) {
      setStatus('unsupported')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      const preferred = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4']
      const mime = preferred.find((m) => MediaRecorder.isTypeSupported?.(m)) ?? ''
      const recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream)
      recorderRef.current = recorder
      chunksRef.current = []
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data)
      }
      recorder.onstop = () => {
        releaseStream()
        clearTimer()
        const recorded = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' })
        const elapsed = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000))
        if (recorded.size > 0) {
          if (url) URL.revokeObjectURL(url)
          const nextUrl = URL.createObjectURL(recorded)
          setBlob(recorded)
          setUrl(nextUrl)
          setSeconds(elapsed)
          setStatus('recorded')
          onVoiceChange?.({
            durationSec: elapsed,
            sizeLabel: sizeLabelFor(recorded.size),
            mime: recorded.type || 'audio/webm',
          })
        } else {
          setStatus('idle')
          setError('Nothing was captured. Try again with the mic a little closer.')
        }
      }

      startedAtRef.current = Date.now()
      setSeconds(0)
      recorder.start(250)
      setStatus('recording')

      timerRef.current = setInterval(() => {
        const elapsed = (Date.now() - startedAtRef.current) / 1000
        setSeconds(elapsed)
        if (elapsed >= MAX_SECONDS) stop()
      }, 200)
    } catch {
      setStatus('denied')
      setError('Microphone access was blocked. Allow the mic in your browser settings, or just type instead.')
    }
  }

  const stop = () => {
    const recorder = recorderRef.current
    if (recorder && recorder.state !== 'inactive') recorder.stop()
  }
  stopRef.current = stop

  const discard = () => {
    clearTimer()
    releaseStream()
    if (url) URL.revokeObjectURL(url)
    setUrl('')
    setBlob(null)
    setSeconds(0)
    setStatus('idle')
    onVoiceChange?.(null)
  }

  const recording = status === 'recording'

  return (
    <div className="plan-voice">
      {/* The textarea stays primary: voice is an option, not a gate. */}
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="w-full resize-none rounded-2xl border border-[var(--plan-ink)]/15 bg-white px-4 py-3 pr-4 text-[0.95rem] font-medium text-[oklch(0.22_0.03_150)] shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] outline-none transition placeholder:font-normal placeholder:text-black/25 focus:border-[var(--plan-ink)] focus:ring-4 focus:ring-[var(--plan-ink)]/12"
        placeholder={placeholder}
      />

      <div className="plan-voice-bar mt-2.5 flex flex-wrap items-center gap-2.5 rounded-2xl px-3 py-2.5">
        <span className="plan-voice-badge inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.12em]">
          <AudioLines size={11} aria-hidden="true" />
          Voice note available
        </span>

        {status === 'recorded' ? (
          <>
            <span className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold">
              <AudioLines size={13} aria-hidden="true" />
              {fmt(seconds)} recorded
            </span>
            <audio src={url} controls preload="metadata" className="plan-voice-player h-9 max-w-[15rem] flex-1" />
            <button
              type="button"
              onClick={discard}
              className="plan-voice-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.72rem] font-bold"
            >
              <Trash2 size={12} aria-hidden="true" />
              Discard
            </button>
            <button
              type="button"
              onClick={() => {
                discard()
                void start()
              }}
              className="plan-voice-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.72rem] font-bold"
            >
              <RotateCcw size={12} aria-hidden="true" />
              Record again
            </button>
          </>
        ) : recording ? (
          <>
            <span className="inline-flex items-center gap-2 text-[0.78rem] font-bold text-[var(--plan-ink)]">
              <span className="plan-voice-rec-dot" aria-hidden="true" />
              Recording {fmt(seconds)}
              <span className="opacity-50">/ {fmt(MAX_SECONDS)}</span>
            </span>
            <span className="plan-voice-waves" aria-hidden="true">
              <span /><span /><span /><span /><span />
            </span>
            <button
              type="button"
              onClick={stop}
              className="plan-voice-stop ml-auto inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.74rem] font-bold"
            >
              <Square size={11} fill="currentColor" aria-hidden="true" />
              Stop
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => void start()}
              className="plan-voice-mic inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.74rem] font-bold"
            >
              <Mic size={13} aria-hidden="true" />
              Record instead
            </button>
            <span className="text-[0.72rem] leading-snug opacity-60">
              No typing needed — say it in your own words, up to {fmt(MAX_SECONDS)}.
            </span>
          </>
        )}
      </div>

      {error ? (
        <p role="status" className="mt-2 text-[0.72rem] font-medium text-red-600">
          {error}
        </p>
      ) : null}
      {status === 'unsupported' ? (
        <p role="status" className="mt-2 text-[0.72rem] font-medium text-red-600">
          This browser can&apos;t record audio. Type your answer instead — it works just as well.
        </p>
      ) : null}
      {status === 'recorded' ? (
        <p className="mt-2 text-[0.7rem] leading-relaxed opacity-55">
          Play it back to check. The note stays in this browser until you send the form.
        </p>
      ) : null}
    </div>
  )
}
