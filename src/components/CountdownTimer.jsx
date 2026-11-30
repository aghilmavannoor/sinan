import { useState, useEffect, useRef } from 'react'
import MoonDivider from './MoonDivider'

/* Target: Saturday 05 December 2026 13:00:00 IST (UTC+5:30) = UTC 07:30:00 */
const TARGET = new Date('2026-12-05T07:30:00Z').getTime()

function pad(n, digits = 2) {
  return String(Math.max(0, n)).padStart(digits, '0')
}

function getTimeLeft() {
  const diff = Math.max(0, TARGET - Date.now())
  return {
    diff,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    mins: Math.floor((diff % 3600000) / 60000),
    secs: Math.floor((diff % 60000) / 1000),
  }
}

function CountUnit({ value, label, digits = 2 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.55rem', width: '100%' }}>
      <div style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(1.75rem,6vw,3.6rem)',
        fontWeight: 300,
        color: '#FAF7F2',
        lineHeight: 1,
        width: '100%',
        textAlign: 'center',
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(201,168,76,0.34)',
        padding: 'clamp(0.55rem,2vw,0.9rem) 0.3rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(to right,transparent,rgba(201,168,76,0.55),transparent)' }} />
        {pad(value, digits)}
      </div>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.42rem,1.2vw,0.58rem)', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(232,213,163,0.85)' }}>
        {label}
      </span>
    </div>
  )
}

/* Stars connecting into a heart-shaped constellation (#7) */
const HEART_STARS = [
  [120, 48], [98, 30], [72, 26], [50, 40], [44, 66],
  [58, 92], [86, 114], [120, 136], [154, 114], [182, 92],
  [196, 66], [190, 40], [168, 26], [142, 30],
]

export default function CountdownTimer() {
  const [t, setT] = useState(getTimeLeft())
  const [celebrated, setCelebrated] = useState(false)
  const celebratedRef = useRef(false)
  const btnRef = useRef(null)

  const fireCelebration = (x, y) => {
    window.dispatchEvent(new CustomEvent('wedding:celebrate', { detail: { x, y } }))
    setCelebrated(true)
    setTimeout(() => setCelebrated(false), 2400)
  }

  useEffect(() => {
    const id = setInterval(() => {
      const next = getTimeLeft()
      setT(next)
      if (next.diff === 0 && !celebratedRef.current) {
        celebratedRef.current = true
        fireCelebration(window.innerWidth / 2, window.innerHeight * 0.45)
      }
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const handleCelebrateClick = (e) => {
    const rect = btnRef.current?.getBoundingClientRect()
    const x = rect ? rect.left + rect.width / 2 : e.clientX
    const y = rect ? rect.top : e.clientY
    fireCelebration(x, y)
  }

  const heartPath =
    HEART_STARS.map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'}${x} ${y}`).join(' ') + ' Z'

  return (
    <section
      className="inv-section"
      id="countdown"
      style={{
        background: 'linear-gradient(160deg,#1A0E14 0%,#2D1A26 45%,#1A0E14 100%)',
        color: '#FAF7F2',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Star field background */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[
          [80, 40, 1.2, 3.1], [200, 80, 0.9, 2.4], [360, 30, 1.5, 3.8], [510, 60, 1.0, 2.9], [660, 25, 1.3, 4.2],
          [790, 55, 0.8, 3.5], [910, 35, 1.6, 2.7], [1055, 70, 1.1, 3.3], [1155, 42, 1.4, 2.6],
          [140, 440, 1.0, 3.9], [600, 460, 1.2, 4.5], [1005, 452, 0.9, 3.1], [340, 420, 0.8, 2.8],
          [720, 30, 1.0, 3.7], [480, 420, 1.1, 4.1], [900, 410, 0.9, 2.5], [1120, 420, 1.3, 3.6],
        ].map(([cx, cy, r, dur], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#C9A84C">
            <animate attributeName="opacity" values="0.7;0.1;0.7" dur={`${dur}s`} repeatCount="indefinite" />
          </circle>
        ))}
        {[[120, 120, 3.6], [970, 110, 2.8], [580, 350, 3.2], [230, 380, 2.9], [1050, 300, 3.4]].map(([cx, cy, dur], i) => (
          <path key={i} d={`M${cx} ${cy - 7}L${cx + 2.5} ${cy - 2.5}L${cx + 7} ${cy}L${cx + 2.5} ${cy + 2.5}L${cx} ${cy + 7}L${cx - 2.5} ${cy + 2.5}L${cx - 7} ${cy}L${cx - 2.5} ${cy - 2.5}Z`} fill="#C9A84C">
            <animate attributeName="opacity" values="0.6;0.08;0.6" dur={`${dur}s`} repeatCount="indefinite" />
          </path>
        ))}
      </svg>

      {/* Glowing Crescent Moon (#6) */}
      <svg
        style={{
          position: 'absolute',
          top: '1.5rem',
          right: '7%',
          width: 'clamp(76px,12vw,125px)',
          opacity: 0.35,
          pointerEvents: 'none',
          animation: 'moonAuraPulse 5s ease-in-out infinite',
        }}
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
      >
        <path d="M60 16 Q92 28 98 60 Q92 92 60 104 Q82 92 82 60 Q82 28 60 16Z" fill="#E8D5A3" />
      </svg>

      <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Heart-shaped constellation (#7) */}
        <div className="fade-in-up" style={{ margin: '0 auto 0.6rem', width: 220, maxWidth: '100%' }}>
          <svg viewBox="0 0 240 155" fill="none" style={{ width: 200, height: 'auto', margin: '0 auto' }} aria-label="Stars connecting into a heart constellation">
            <path
              d={heartPath}
              stroke="rgba(232,213,163,0.72)"
              strokeWidth="1"
              strokeDasharray="520"
              style={{ animation: 'constellationDraw 6.5s ease-in-out infinite' }}
              fill="rgba(242,196,206,0.04)"
            />
            {HEART_STARS.map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r={idx === 0 || idx === 7 ? 3 : 2} fill="#F5E5AE">
                  <animate
                    attributeName="opacity"
                    values="0.95;0.3;0.95"
                    dur={`${2.2 + (idx % 5) * 0.4}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            ))}
          </svg>
        </div>

        <p className="section-eyebrow fade-in-up" style={{ color: 'rgba(232,213,163,0.85)' }}>Counting Down to Forever</p>
        <h2 className="fade-in-up" style={{ fontFamily: 'var(--font-script)', fontSize: 'clamp(2.2rem,6vw,3.8rem)', color: '#FAE5EB', marginBottom: '2.4rem' }}>
          Our Special Day
        </h2>

        <div className="fade-in-up delay-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 'clamp(0.45rem,2.2vw,1.25rem)', maxWidth: 500, margin: '0 auto' }}>
          <CountUnit value={t.days}  label="Days" digits={3} />
          <CountUnit value={t.hours} label="Hours" />
          <CountUnit value={t.mins}  label="Minutes" />
          <CountUnit value={t.secs}  label="Seconds" />
        </div>

        {/* Countdown Celebration Button with Hearts & Confetti (#12) */}
        <div className="fade-in-up delay-2" style={{ marginTop: '2.1rem' }}>
          <button
            ref={btnRef}
            type="button"
            onClick={handleCelebrateClick}
            className="gold-btn"
            style={{
              background: celebrated ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.04)',
              color: '#F5EDD0',
              borderColor: 'rgba(232,213,163,0.65)',
              padding: '0.75rem 1.8rem',
            }}
          >
            {celebrated ? '♥ Celebration Sent! ♥' : '✦ Send Blessings & Celebrate ✦'}
          </button>
        </div>

        <div className="fade-in-up delay-2" style={{ marginTop: '2.2rem', fontFamily: 'Amiri,serif', fontSize: 'clamp(1rem,2.5vw,1.4rem)', color: 'rgba(232,213,163,0.75)', direction: 'rtl' }}>
          بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
        </div>
        <p className="fade-in-up delay-3" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(0.78rem,1.8vw,0.95rem)', color: 'rgba(232,213,163,0.6)', marginTop: '0.5rem' }}>
          May Allah bless you and bestow blessings upon you, and join you both in goodness.
        </p>
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <MoonDivider color="#FAF7F2" opacity={0.28} />
      </div>
    </section>
  )
}
