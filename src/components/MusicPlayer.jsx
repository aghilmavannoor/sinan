import { useState, useRef, useEffect } from 'react'

/* Gentle pentatonic chime notes (Hz) for ambient fallback when no MP3 is configured */
const NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33]

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const audioRef   = useRef(null)
  const ctxRef     = useRef(null)
  const timerRef   = useRef(null)
  const noteIdxRef = useRef(0)

  const stopAmbient = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {})
      ctxRef.current = null
    }
  }

  const startAmbient = async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    if (ctx.state === 'suspended') {
      await ctx.resume().catch(() => {})
    }
    ctxRef.current = ctx

    const playNote = () => {
      if (!ctxRef.current || ctxRef.current.state === 'closed') return
      const now  = ctx.currentTime
      const osc  = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = NOTES[noteIdxRef.current % NOTES.length]
      noteIdxRef.current += 1

      gain.gain.setValueAtTime(0.001, now)
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.12)
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 1.8)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 1.85)
    }

    playNote()
    timerRef.current = setInterval(playNote, 1600)
  }

  useEffect(() => () => stopAmbient(), [])

  const toggle = async () => {
    const audio = audioRef.current
    if (playing) {
      if (audio) audio.pause()
      stopAmbient()
      setPlaying(false)
      return
    }

    // Try external audio source if provided, otherwise use serene Web Audio chimes
    if (audio && audio.getAttribute('src')) {
      try {
        await audio.play()
        setPlaying(true)
        return
      } catch {
        // fallback to Web Audio below
      }
    }
    await startAmbient()
    setPlaying(true)
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.2rem',
      left: '1.2rem',
      zIndex: 998,
    }}>
      <audio ref={audioRef} loop preload="none">
        <track kind="captions" />
      </audio>

      <button
        onClick={toggle}
        title={playing ? 'Pause music' : 'Play gentle wedding chimes'}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.7rem 1.05rem',
          borderRadius: 40,
          border: '1.5px solid rgba(201,168,76,0.65)',
          background: playing ? 'rgba(201,168,76,0.94)' : 'rgba(250,247,242,0.94)',
          color: playing ? '#2E1A22' : '#9C7824',
          cursor: 'pointer',
          touchAction: 'manipulation',
          boxShadow: playing
            ? '0 4px 18px rgba(201,168,76,0.5)'
            : '0 4px 18px rgba(139,58,82,0.14)',
          transition: 'all 0.3s',
          backdropFilter: 'blur(8px)',
          fontFamily: 'var(--font-display)',
          fontSize: '0.58rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}
      >
        {playing ? (
          <svg viewBox="0 0 20 20" fill="currentColor" style={{ width:14,height:14 }}>
            <rect x="4"  y="3" width="4" height="14" rx="1.5"/>
            <rect x="12" y="3" width="4" height="14" rx="1.5"/>
          </svg>
        ) : (
          <svg viewBox="0 0 20 20" fill="currentColor" style={{ width:14,height:14 }}>
            <path d="M17 3.5l-9-1.5v10.3A3 3 0 105.5 15V7.5l7 1.167V5.5l-7-1.167V3.5L17 5V3.5z"/>
          </svg>
        )}
        <span>{playing ? 'Pause' : 'Music'}</span>
      </button>
    </div>
  )
}
