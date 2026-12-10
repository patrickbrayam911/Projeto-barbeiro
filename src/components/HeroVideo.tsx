import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { asset } from '../data'

// Vídeo decorativo de fundo: não toca sozinho com movimento reduzido e sempre pode ser pausado.
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const reduceMotion = useReducedMotion()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (reduceMotion) {
      video.pause()
      return
    }
    video.play().catch(() => setPlaying(false))
  }, [reduceMotion])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    if (video.paused) void video.play()
    else video.pause()
  }

  return (
    <>
      <video
        ref={ref}
        className="hero-video"
        muted
        loop
        playsInline
        preload="metadata"
        poster={asset('media/hero-poster.webp')}
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={asset('media/hero.mp4')} type="video/mp4" />
      </video>
      <button className="video-toggle" type="button" onClick={toggle}>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
          {playing ? <path d="M2 1h2v8H2zM6 1h2v8H6z" fill="currentColor" /> : <path d="M2 1l7 4-7 4z" fill="currentColor" />}
        </svg>
        {playing ? 'Pausar vídeo' : 'Reproduzir vídeo'}
      </button>
    </>
  )
}
