import MoonDivider from './MoonDivider'

function CoupleIllustration() {
  return (
    <div
      className="photo-frame-reveal"
      style={{
        margin: '0 auto 2.2rem',
        maxWidth: 348,
        padding: '1.1rem 1rem 0.9rem',
        background: 'rgba(255, 255, 255, 0.72)',
        border: '1px solid rgba(201, 168, 76, 0.36)',
        borderRadius: 8,
        boxShadow: '0 12px 40px rgba(139, 58, 82, 0.08)',
        position: 'relative',
      }}
    >
      <div style={{ position: 'absolute', inset: 6, border: '1px solid rgba(201, 168, 76, 0.2)', borderRadius: 4, pointerEvents: 'none' }} />
      <svg viewBox="0 0 320 230" fill="none" style={{ width: '100%', height: 'auto', margin: '0 auto' }} aria-label="Wedding couple illustration surrounded by cherry blossoms">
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

        {/* Groom silhouette */}
        <g transform="translate(106, 72)">
          <circle cx="24" cy="24" r="12" fill="#8B3A52" opacity="0.88" />
          <path d="M13 19 Q24 9 35 19 L34 22 L14 22 Z" fill="#C9A84C" opacity="0.9" />
          <path d="M6 122 L11 45 Q13 38 24 38 Q35 38 37 45 L42 122 Z" fill="#8B3A52" opacity="0.9" />
          <line x1="24" y1="39" x2="24" y2="92" stroke="#E8D5A3" strokeWidth="1.3" />
          <path d="M36 48 Q48 64 52 78" stroke="#8B3A52" strokeWidth="6" strokeLinecap="round" opacity="0.88" />
        </g>

        {/* Bride silhouette */}
        <g transform="translate(160, 76)">
          <path d="M26 16 Q48 34 52 118 L34 118 Q34 56 20 28 Z" fill="#F2C4CE" opacity="0.65" />
          <circle cx="22" cy="22" r="11" fill="#A44A64" opacity="0.88" />
          <path d="M10 22 Q22 8 34 22 Q32 34 22 36 Q12 34 10 22 Z" fill="#D994A5" opacity="0.9" />
          <path d="M14 14 Q22 10 30 14" stroke="#C9A84C" strokeWidth="1.5" fill="none" />
          <path d="M10 42 Q22 36 34 42 L48 118 L-6 118 Z" fill="#E8B8C4" opacity="0.92" />
          <path d="M10 42 Q22 36 34 42 L48 118 L-6 118 Z" stroke="#C9A84C" strokeWidth="0.9" opacity="0.65" fill="none" />
          <circle cx="0" cy="76" r="5" fill="#F7D2DC" />
          <circle cx="5" cy="73" r="4" fill="#C98B9B" opacity="0.8" />
          <circle cx="-4" cy="73" r="4" fill="#9BAD9A" opacity="0.7" />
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

/* Golden wedding rings rotating and joining together (#5) */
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

        {/* Left wedding ring */}
        <g style={{ transformOrigin: '56px 33px', animation: 'ringJoinLeft 5.4s ease-in-out infinite' }}>
          <circle cx="56" cy="33" r="17" stroke="url(#ringGold1)" strokeWidth="4.2" fill="none" />
          <circle cx="56" cy="33" r="15.3" stroke="rgba(255,252,240,0.65)" strokeWidth="0.8" fill="none" />
        </g>

        {/* Right wedding ring */}
        <g style={{ transformOrigin: '84px 33px', animation: 'ringJoinRight 5.4s ease-in-out infinite' }}>
          <circle cx="84" cy="33" r="17" stroke="url(#ringGold2)" strokeWidth="4.2" fill="none" />
          <circle cx="84" cy="33" r="15.3" stroke="rgba(255,252,240,0.65)" strokeWidth="0.8" fill="none" />
          {/* Tiny diamond accent on bride ring */}
          <path d="M84 11 L87.5 15.5 L84 18.5 L80.5 15.5 Z" fill="#FFFDF6" stroke="#C9A84C" strokeWidth="0.9" />
        </g>

        {/* Glint sparkle when rings unite */}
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
  return (
    <div className="photo-frame-reveal" style={{
      background: 'rgba(255,255,255,0.72)',
      border: `1px solid ${borderColor}`,
      borderRadius: 4,
      padding: 'clamp(1.8rem,4vw,2.6rem) clamp(1.2rem,3vw,2rem)',
      position: 'relative',
      flex: 1,
      minWidth: 260,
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
        fontSize: 'clamp(2rem,5vw,3.1rem)',
        color: 'var(--burgundy)',
        lineHeight: 1.12,
        marginBottom: '0.35rem',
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

        <CoupleIllustration />
        <GoldenWeddingRings />

        <div style={{ display: 'flex', gap: 'clamp(1rem,3vw,2rem)', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'stretch' }}>
          <PersonCard
            role="The Groom"
            name="Muhammed Sinan"
            parentLabel="SON OF"
            fatherName="MR ZUBAIR MUSLIYAR"
            motherName="MRS SUMAYYA"
            side="groom"
          />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.5rem', minWidth: 36 }}>
            <svg viewBox="0 0 40 120" fill="none" style={{ width: 36, height: 120 }}>
              <line x1="20" y1="0" x2="20" y2="42" stroke="#C9A84C" strokeWidth="0.8" opacity="0.5" />
              <path d="M20 48 Q28 54 34 60 Q28 66 20 72 Q12 66 6 60 Q12 54 20 48Z" fill="#C9A84C" opacity="0.65" />
              <line x1="20" y1="78" x2="20" y2="120" stroke="#C9A84C" strokeWidth="0.8" opacity="0.5" />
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

      <MoonDivider />
    </section>
  )
}
