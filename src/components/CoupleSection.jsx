import { useEffect, useRef, useState } from 'react'
import MoonDivider from './MoonDivider'

function CoupleIllustration() {
  return (
    <div
      style={{
        margin: '0 auto 2rem',
        maxWidth: 348,
        padding: '1.1rem 1rem 0.9rem',
        background: 'rgba(255, 255, 255, 0.72)',
        border: '1px solid rgba(201, 168, 76, 0.36)',
        borderRadius: 8,
        boxShadow: '0 12px 40px rgba(139, 58, 82, 0.08)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', inset: 6, border: '1px solid rgba(201, 168, 76, 0.2)', borderRadius: 4, pointerEvents: 'none' }} />
      <svg viewBox="0 0 320 230" fill="none" style={{ width: '100%', height: 'auto', margin: '0 auto' }} aria-label="Groom and Bride walking from opposite sides and holding hands surrounded by cherry blossoms">
        <defs>
          <radialGradient id="archGlow" cx="50%" cy="45%" r="52%">
            <stop offset="0%" stopColor="#FFF7F2" />
            <stop offset="70%" stopColor="#FAE8EE" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FAF7F2" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="160" cy="115" r="98" fill="url(#archGlow)" />

        {/* Celestial crescent & arch */}
        <path d="M58 195 L58 112 A102 102 0 0 1 262 112 L262 195" stroke="#C9A84C" strokeWidth="1.2" opacity="0.55" fill="none" />
        <path d="M68 195 L68 115 A92 92 0 0 1 252 115 L252 195" stroke="#C9A84C" strokeWidth="0.7" strokeDasharray="3 4" opacity="0.4" fill="none" />
        <path
          d="M160 12 Q173 17 176 28 Q173 39 160 44 Q169 39 169 28 Q169 17 160 12 Z"
          fill="#C9A84C"
          style={{ animation: 'moonAuraPulse 4s ease-in-out infinite' }}
        />
        {[[108, 34], [212, 34], [78, 66], [242, 66]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="1.8" fill="#C9A84C" opacity="0.75" />
        ))}

        {/* Groom entering from left side */}
        <g className="groom-figure">
          <g transform="translate(106, 72)">
            <circle cx="24" cy="24" r="12" fill="#8B3A52" opacity="0.9" />
            <path d="M13 19 Q24 9 35 19 L34 22 L14 22 Z" fill="#C9A84C" opacity="0.92" />
            <path d="M6 122 L11 45 Q13 38 24 38 Q35 38 37 45 L42 122 Z" fill="#8B3A52" opacity="0.92" />
            <line x1="24" y1="39" x2="24" y2="92" stroke="#E8D5A3" strokeWidth="1.3" />
            {/* Groom inner arm reaching to hold bride's hand at center */}
            <g className="groom-hand-arm">
              <path d="M35 50 Q44 68 53 82" stroke="#8B3A52" strokeWidth="5.8" strokeLinecap="round" opacity="0.92" />
              <circle cx="53" cy="82" r="3.4" fill="#A65E73" />
            </g>
          </g>
        </g>

        {/* Bride entering from right side */}
        <g className="bride-figure">
          <g transform="translate(166, 76)">
            <path d="M26 16 Q48 34 52 118 L34 118 Q34 56 20 28 Z" fill="#F2C4CE" opacity="0.68" />
            <circle cx="22" cy="22" r="11" fill="#A44A64" opacity="0.9" />
            <path d="M10 22 Q22 8 34 22 Q32 34 22 36 Q12 34 10 22 Z" fill="#D994A5" opacity="0.92" />
            <path d="M14 14 Q22 10 30 14" stroke="#C9A84C" strokeWidth="1.5" fill="none" />
            <path d="M10 42 Q22 36 34 42 L48 118 L-6 118 Z" fill="#E8B8C4" opacity="0.94" />
            <path d="M10 42 Q22 36 34 42 L48 118 L-6 118 Z" stroke="#C9A84C" strokeWidth="0.9" opacity="0.65" fill="none" />
            {/* Bride inner arm reaching to hold groom's hand at center */}
            <g className="bride-hand-arm">
              <path d="M10 46 Q2 64 -5 78" stroke="#D994A5" strokeWidth="5.2" strokeLinecap="round" opacity="0.95" />
              <circle cx="-5" cy="78" r="3.2" fill="#E6AFC0" />
            </g>
            {/* Outer floral bouquet */}
            <circle cx="40" cy="76" r="4.5" fill="#F7D2DC" />
            <circle cx="44" cy="73" r="3.6" fill="#C98B9B" opacity="0.82" />
            <circle cx="37" cy="73" r="3.4" fill="#9BAD9A" opacity="0.72" />
          </g>
        </g>

        {/* Clasped hands golden glow & tiny rising heart */}
        <g className="hands-clasp-glow">
          <circle cx="160" cy="154" r="11" fill="rgba(232, 213, 163, 0.35)" />
          <circle cx="160" cy="154" r="4.5" fill="#F2C4CE" stroke="#C9A84C" strokeWidth="1.1" />
          <path
            d="M160 143 C160 143 153 138.2 153 133.5 C153 131.1 154.9 129.4 157.1 129.4 C158.5 129.4 159.6 130.2 160 131.4 C160.4 130.2 161.5 129.4 162.9 129.4 C165.1 129.4 167 131.1 167 133.5 C167 138.2 160 143 160 143 Z"
            fill="#E8A5B5"
            stroke="#C9A84C"
            strokeWidth="0.9"
          />
        </g>

        {/* Ground floral garland & blooming cherry blossoms */}
        <line x1="40" y1="195" x2="280" y2="195" stroke="#C9A84C" strokeWidth="0.9" opacity="0.45" />
        {[
          [56, 188, 10], [74, 194, 8], [264, 188, 10], [246, 194, 8],
          [54, 116, 9], [266, 116, 9], [88, 68, 8], [232, 68, 8]
        ].map(([cx, cy, r], i) => (
          <g key={i} className="bloom-flower" style={{ transitionDelay: `${0.08 * i}s` }} opacity="0.92">
            <g transform={`translate(${cx},${cy})`}>
              {[0, 72, 144, 216, 288].map((deg, k) => (
                <ellipse key={k} cx="0" cy={-r * 0.58} rx={r * 0.4} ry={r * 0.6} fill={k % 2 === 0 ? '#F5D0D8' : '#F2BAC8'} transform={`rotate(${deg})`} />
              ))}
              <circle cx="0" cy="0" r={r * 0.24} fill="#E8D5A3" />
            </g>
          </g>
        ))}
        <ellipse cx="94"  cy="192" rx="7" ry="2.8" fill="#9BAD9A" opacity="0.55" transform="rotate(-18 94 192)" />
        <ellipse cx="226" cy="192" rx="7" ry="2.8" fill="#9BAD9A" opacity="0.55" transform="rotate(18 226 192)" />
      </svg>
    </div>
  )
}

/* Golden wedding rings rotating and joining together */
function GoldenWeddingRings() {
  return (
    <div className="fade-in-up" style={{ margin: '0 auto 1.6rem', display: 'flex', justifyContent: 'center' }}>
      <svg viewBox="0 0 140 62" fill="none" style={{ width: 136, height: 60 }} aria-label="Golden wedding rings joining together">
        <defs>
          <linearGradient id="ringGold1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E5AE" />
            <stop offset="50%" stopColor="#C9A84C" />
            <stop offset="100%" stopColor="#9A7420" />
          </linearGradient>
          <linearGradient id="ringGold2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F2DF9F" />
            <stop offset="50%" stopColor="#D6B45A" />
            <stop offset="100%" stopColor="#9E7923" />
          </linearGradient>
        </defs>

        <g style={{ transformOrigin: '56px 33px', animation: 'ringJoinLeft 5.4s ease-in-out infinite' }}>
          <circle cx="56" cy="33" r="17" stroke="url(#ringGold1)" strokeWidth="4.2" fill="none" />
          <circle cx="56" cy="33" r="15.3" stroke="rgba(255,252,240,0.65)" strokeWidth="0.8" fill="none" />
        </g>

        <g style={{ transformOrigin: '84px 33px', animation: 'ringJoinRight 5.4s ease-in-out infinite' }}>
          <circle cx="84" cy="33" r="17" stroke="url(#ringGold2)" strokeWidth="4.2" fill="none" />
          <circle cx="84" cy="33" r="15.3" stroke="rgba(255,252,240,0.65)" strokeWidth="0.8" fill="none" />
          <path d="M84 11 L87.5 15.5 L84 18.5 L80.5 15.5 Z" fill="#FFFDF6" stroke="#C9A84C" strokeWidth="0.9" />
        </g>

        <g style={{ transformOrigin: '70px 14px', animation: 'ringGlint 5.4s ease-in-out infinite' }}>
          <path d="M70 5 L72 12 L79 14 L72 16 L70 23 L68 16 L61 14 L68 12 Z" fill="#DFBF67" />
        </g>
      </svg>
    </div>
  )
}

function PersonCard({ role, name, parentLabel, fatherName, motherName, side }) {
  const borderColor = side === 'groom' ? 'rgba(139,58,82,0.3)' : 'rgba(201,168,76,0.3)'
  const accentColor = side === 'groom' ? 'var(--burgundy)'    : 'var(--gold)'
  const slideClass  = side === 'groom' ? 'couple-card-left'   : 'couple-card-right'
  return (
    <div className={slideClass} style={{
      background: 'rgba(255,255,255,0.72)',
      border: `1px solid ${borderColor}`,
      borderRadius: 4,
      padding: 'clamp(1.8rem,4vw,2.6rem) clamp(1.2rem,3vw,2rem)',
      position: 'relative',
      flex: 'none',
      width: '100%',
      backdropFilter: 'blur(4px)',
      boxShadow: '0 8px 40px rgba(139,58,82,0.06)',
      textAlign: 'center',
    }}>
      <div style={{
        position: 'absolute', inset: 7,
        border: `1px solid ${borderColor}`,
        borderRadius: 2,
        pointerEvents: 'none'
      }} />

      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(0.52rem,1.2vw,0.65rem)',
        letterSpacing: '0.5em',
        textTransform: 'uppercase',
        color: accentColor,
        marginBottom: '0.9rem',
      }}>
        ✦ &nbsp; {role} &nbsp; ✦
      </p>

      <div style={{
        fontFamily: 'var(--font-script)',
        fontSize: 'clamp(1.85rem,5.5vw,2.85rem)',
        color: 'var(--burgundy)',
        lineHeight: 1.15,
        marginBottom: '0.35rem',
        whiteSpace: 'nowrap',
      }}>
        {name}
      </div>

      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '0.62rem',
        letterSpacing: '0.28em',
        color: 'var(--text-light)',
        marginBottom: '0.8rem',
      }}>
        {name.toUpperCase()}
      </p>

      <svg viewBox="0 0 160 12" fill="none" style={{ width: 160, margin: '0 auto 0.9rem' }}>
        <line x1="0" y1="6" x2="55" y2="6" stroke="#C9A84C" strokeWidth="0.8" opacity="0.5" />
        <circle cx="80" cy="6" r="3" fill="#C9A84C" opacity="0.6" />
        <line x1="105" y1="6" x2="160" y2="6" stroke="#C9A84C" strokeWidth="0.8" opacity="0.5" />
      </svg>

      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(0.52rem,1.1vw,0.62rem)',
        letterSpacing: '0.32em',
        textTransform: 'uppercase',
        color: 'var(--gold)',
        marginBottom: '0.55rem',
      }}>
        {parentLabel}
      </p>

      <p style={{
        fontFamily: 'var(--font-serif)',
        fontStyle: 'italic',
        fontSize: 'clamp(0.92rem,2vw,1.1rem)',
        color: 'var(--text-mid)',
        lineHeight: 1.7,
      }}>
        {fatherName}<br />
        <span style={{ color: 'var(--text-light)', fontSize: '0.9em' }}>&amp;</span><br />
        {motherName}
      </p>

      <svg viewBox="0 0 60 30" fill="none" style={{ width: 60, margin: '1rem auto 0' }}>
        <g className="bloom-flower">
          <circle cx="30" cy="15" r="8"   fill="#F5D0D8" opacity="0.75" />
          <circle cx="22" cy="11" r="5.5" fill="#F2C4CE" opacity="0.75" />
          <circle cx="38" cy="11" r="5.5" fill="#F2C4CE" opacity="0.75" />
          <circle cx="20" cy="17" r="5"   fill="#FAD5DD" opacity="0.75" />
          <circle cx="40" cy="17" r="5"   fill="#FAD5DD" opacity="0.75" />
          <circle cx="30" cy="8"  r="3.5" fill="#F5D0D8" opacity="0.75" />
          <circle cx="30" cy="14" r="2.5" fill="#C9A84C" opacity="0.65" />
        </g>
      </svg>
    </div>
  )
}

export default function CoupleSection() {
  const uniteRef = useRef(null)
  const [united, setUnited] = useState(false)

  useEffect(() => {
    const el = uniteRef.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      el.style.setProperty('--unite', '1')
      setUnited(true)
      return
    }

    let rafId = null
    const updateProgress = () => {
      rafId = null
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 700
      const start = vh * 0.94
      const end = vh * 0.32
      const raw = (start - rect.top) / (start - end)
      const clamped = Math.min(1, Math.max(0, raw))
      const eased = 1 - Math.pow(1 - clamped, 2)
      el.style.setProperty('--unite', eased.toFixed(4))
      setUnited(eased > 0.35)
    }

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [])

  return (
    <section className="inv-section" id="couple" style={{ background: 'linear-gradient(180deg, #FAF7F2 0%, #F5EFE6 100%)' }}>
      <svg className="branch-deco top-left bloom-on-scroll" width="200" height="180" viewBox="0 0 200 180" fill="none" aria-hidden="true" style={{ opacity: 0.45 }}>
        <path d="M0 180 Q55 110 95 70 Q128 38 165 10" stroke="#C4A09E" strokeWidth="2" fill="none" />
        <path d="M95 70 Q130 58 162 60" stroke="#C4A09E" strokeWidth="1.4" fill="none" />
        <g className="bloom-flower">
          <circle cx="162" cy="60" r="7" fill="#F5D0D8" />
          <circle cx="155" cy="54" r="5" fill="#F2C4CE" />
          <circle cx="169" cy="54" r="5" fill="#F2C4CE" />
          <circle cx="152" cy="63" r="4.5" fill="#FAD5DD" />
          <circle cx="172" cy="63" r="4.5" fill="#FAD5DD" />
          <circle cx="162" cy="51" r="3.2" fill="#F5D0D8" />
          <circle cx="162" cy="59" r="2.5" fill="#C9A84C" opacity="0.7" />
        </g>
      </svg>
      <svg className="branch-deco top-right bloom-on-scroll" width="200" height="180" viewBox="0 0 200 180" fill="none" aria-hidden="true" style={{ opacity: 0.45 }}>
        <path d="M0 180 Q55 110 95 70 Q128 38 165 10" stroke="#C4A09E" strokeWidth="2" fill="none" />
        <path d="M95 70 Q130 58 162 60" stroke="#C4A09E" strokeWidth="1.4" fill="none" />
        <g className="bloom-flower">
          <circle cx="162" cy="60" r="7" fill="#F5D0D8" />
          <circle cx="155" cy="54" r="5" fill="#F2C4CE" />
          <circle cx="169" cy="54" r="5" fill="#F2C4CE" />
          <circle cx="152" cy="63" r="4.5" fill="#FAD5DD" />
          <circle cx="172" cy="63" r="4.5" fill="#FAD5DD" />
          <circle cx="162" cy="51" r="3.2" fill="#F5D0D8" />
          <circle cx="162" cy="59" r="2.5" fill="#C9A84C" opacity="0.7" />
        </g>
      </svg>

      <div className="section-container">
        <p className="section-eyebrow fade-in-up">The Beloved Couple</p>
        <h2 className="section-heading fade-in-up">Groom &amp; Bride</h2>

        <div className="fade-in-up delay-1" style={{ fontFamily: 'Amiri,serif', fontSize: 'clamp(1.1rem,2.5vw,1.5rem)', color: 'var(--gold)', marginBottom: '1.8rem', opacity: 0.8 }}>
          ❝ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا ❞
        </div>

        {/* Synchronized Scroll Trigger: Groom & Bride glide from opposite sides to hold hands, while Groom & Bride cards slide in from their respective sides */}
        <div ref={uniteRef} className={`couple-unite-trigger ${united ? 'visible' : ''}`}>
          <CoupleIllustration />
          <GoldenWeddingRings />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', alignItems: 'center', maxWidth: 480, margin: '0 auto' }}>
            <PersonCard
              role="The Groom"
              name="Muhammed Sinan"
              parentLabel="SON OF"
              fatherName="MR ZUBAIR MUSLIYAR"
              motherName="MRS SUMAYYA"
              side="groom"
            />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.2rem 0' }} aria-hidden="true">
              <svg viewBox="0 0 140 24" fill="none" style={{ width: 140, height: 24 }}>
                <line x1="0" y1="12" x2="52" y2="12" stroke="#C9A84C" strokeWidth="0.8" opacity="0.5" />
                <path d="M70 4 Q76 9 82 12 Q76 15 70 20 Q64 15 58 12 Q64 9 70 4Z" fill="#C9A84C" opacity="0.7" />
                <line x1="88" y1="12" x2="140" y2="12" stroke="#C9A84C" strokeWidth="0.8" opacity="0.5" />
              </svg>
            </div>
            <PersonCard
              role="The Bride"
              name="Nasleena Nasrin"
              parentLabel="DAUGHTER OF"
              fatherName="MR JAMALUDHEEN"
              motherName="MRS SALMA"
              side="bride"
            />
          </div>
        </div>
      </div>

      <MoonDivider />
    </section>
  )
}
