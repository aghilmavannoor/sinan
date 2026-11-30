import MoonDivider from './MoonDivider'

export default function ClosingSection() {
  return (
    <section
      className="inv-section"
      id="closing"
      style={{
        background: 'linear-gradient(160deg,#1A0E14 0%,#2D1A26 45%,#1A0E14 100%)',
        color: '#FAF7F2',
        paddingBottom: '5.5rem',
        position: 'relative',
      }}
    >
      {/* Subtle twinkling star field matching CountdownTimer */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[
          [90, 50, 1.2, 3.1], [230, 90, 0.9, 2.4], [380, 42, 1.4, 3.8], [540, 75, 1.0, 2.9],
          [710, 38, 1.3, 4.2], [860, 68, 0.9, 3.5], [1010, 45, 1.5, 2.7], [1135, 85, 1.1, 3.3],
          [140, 490, 1.0, 3.9], [420, 520, 1.2, 4.4], [820, 510, 1.1, 3.2], [1060, 480, 1.3, 3.6],
        ].map(([cx, cy, r, dur], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#C9A84C">
            <animate attributeName="opacity" values="0.7;0.12;0.7" dur={`${dur}s`} repeatCount="indefinite" />
          </circle>
        ))}
        {[[155, 165, 3.5], [1030, 155, 2.9], [280, 430, 3.2], [930, 420, 3.0]].map(([cx, cy, dur], i) => (
          <path key={i} d={`M${cx} ${cy - 7}L${cx + 2.2} ${cy - 2.2}L${cx + 7} ${cy}L${cx + 2.2} ${cy + 2.2}L${cx} ${cy + 7}L${cx - 2.2} ${cy + 2.2}L${cx - 7} ${cy}L${cx - 2.2} ${cy - 2.2}Z`} fill="#C9A84C">
            <animate attributeName="opacity" values="0.55;0.1;0.55" dur={`${dur}s`} repeatCount="indefinite" />
          </path>
        ))}
      </svg>

      {/* Blooming cherry blossom branch decor left */}
      <svg className="branch-deco bottom-left bloom-on-scroll" width="240" height="250" viewBox="0 0 280 300" fill="none" aria-hidden="true" style={{ opacity: 0.35 }}>
        <path d="M0 300 Q75 215 128 155 Q168 100 210 50" stroke="#E8B8C4" strokeWidth="2.1" fill="none" />
        <path d="M128 155 Q170 138 210 128" stroke="#E8B8C4" strokeWidth="1.4" fill="none" opacity="0.65" />
        {[[210, 50, 9], [210, 128, 7.5]].map(([cx, cy, r], i) => (
          <g key={i} className="bloom-flower" style={{ transitionDelay: `${0.08 * i}s` }} opacity="0.88">
            <circle cx={cx} cy={cy} r={r} fill="#F5D0D8" />
            <circle cx={cx - r * 0.8} cy={cy - r * 0.7} r={r * 0.65} fill="#F2C4CE" />
            <circle cx={cx + r * 0.8} cy={cy - r * 0.7} r={r * 0.65} fill="#F2C4CE" />
            <circle cx={cx - r * 0.9} cy={cy + r * 0.4} r={r * 0.6}  fill="#FAD5DD" />
            <circle cx={cx + r * 0.9} cy={cy + r * 0.4} r={r * 0.6}  fill="#FAD5DD" />
            <circle cx={cx}       cy={cy - r}      r={r * 0.45} fill="#F5D0D8" />
            <circle cx={cx}       cy={cy}          r={r * 0.3}  fill="#E8D5A3" opacity="0.8" />
          </g>
        ))}
      </svg>

      {/* Blooming cherry blossom branch decor right */}
      <svg className="branch-deco bottom-right bloom-on-scroll" width="240" height="250" viewBox="0 0 280 300" fill="none" aria-hidden="true" style={{ opacity: 0.35 }}>
        <path d="M0 300 Q75 215 128 155 Q168 100 210 50" stroke="#E8B8C4" strokeWidth="2.1" fill="none" />
        <path d="M128 155 Q170 138 210 128" stroke="#E8B8C4" strokeWidth="1.4" fill="none" opacity="0.65" />
        {[[210, 50, 9], [210, 128, 7.5]].map(([cx, cy, r], i) => (
          <g key={i} className="bloom-flower" style={{ transitionDelay: `${0.08 * i}s` }} opacity="0.86">
            <circle cx={cx} cy={cy} r={r} fill="#F5D0D8" />
            <circle cx={cx - r * 0.8} cy={cy - r * 0.7} r={r * 0.65} fill="#F2C4CE" />
            <circle cx={cx + r * 0.8} cy={cy - r * 0.7} r={r * 0.65} fill="#F2C4CE" />
            <circle cx={cx - r * 0.9} cy={cy + r * 0.4} r={r * 0.6}  fill="#FAD5DD" />
            <circle cx={cx + r * 0.9} cy={cy + r * 0.4} r={r * 0.6}  fill="#FAD5DD" />
            <circle cx={cx}       cy={cy - r}      r={r * 0.45} fill="#F5D0D8" />
            <circle cx={cx}       cy={cy}          r={r * 0.3}  fill="#E8D5A3" opacity="0.8" />
          </g>
        ))}
      </svg>

      {/* Glowing Crescent Moon top */}
      <svg
        style={{
          position: 'absolute',
          top: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 72,
          pointerEvents: 'none',
          animation: 'moonAuraPulse 5s ease-in-out infinite',
        }}
        viewBox="0 0 72 72"
        fill="none"
        aria-hidden="true"
      >
        <path d="M36 10 Q54 17 58 36 Q54 55 36 62 Q50 55 50 36 Q50 17 36 10Z" fill="#E8D5A3" />
        <circle cx="40" cy="23" r="1.4" fill="rgba(250,247,242,0.8)" />
        <circle cx="45" cy="35" r="0.9" fill="rgba(250,247,242,0.65)" />
      </svg>

      <div className="section-container" style={{ paddingTop: '3.5rem' }}>

        <div className="fade-in-up" style={{ marginTop: '3rem', fontFamily: 'Amiri,serif', fontSize: 'clamp(1.6rem,4.5vw,2.6rem)', color: '#E8D5A3' }}>
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </div>

        <p className="section-eyebrow fade-in-up delay-1" style={{ marginTop: '1rem', color: 'rgba(232,213,163,0.88)' }}>
          With Love &amp; Gratitude
        </p>
        <h2 className="section-heading fade-in-up delay-1" style={{ color: '#FAE5EB' }}>
          A Heartfelt Welcome
        </h2>

        <p className="fade-in-up delay-2" style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: 'clamp(1rem,2.5vw,1.3rem)',
          color: 'rgba(250,247,242,0.86)',
          maxWidth: 540,
          margin: '0 auto 1.6rem',
          lineHeight: 1.9,
        }}>
          "May Allah bless your union with love, mercy and endless happiness. May your home be filled with peace, joy and the light of faith."
        </p>

        <MoonDivider color="#FAF7F2" opacity={0.3} />

        {/* Best compliments card */}
        <div className="photo-frame-reveal" style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(201,168,76,0.34)',
          borderRadius: 4,
          padding: '2rem 1.5rem',
          maxWidth: 540,
          margin: '1.8rem auto 0',
          position: 'relative',
          backdropFilter: 'blur(4px)',
          boxShadow: '0 8px 36px rgba(0,0,0,0.22)',
        }}>
          <div style={{ position: 'absolute', inset: 7, border: '1px solid rgba(201,168,76,0.2)', borderRadius: 2, pointerEvents: 'none' }} />

          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.55rem,1.3vw,0.68rem)', letterSpacing: '0.45em', textTransform: 'uppercase', color: '#E8D5A3', marginBottom: '1rem' }}>
            Best Compliments From
          </p>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.1rem,2.8vw,1.45rem)', color: '#FAE5EB', lineHeight: 1.6, letterSpacing: '0.04em' }}>
            Ahmed Adnan, Ayishabi, Hamsa,
          </p>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(0.9rem,2vw,1.15rem)', color: 'rgba(250,247,242,0.8)', marginTop: '0.25rem' }}>
            Friends &amp; Relatives
          </p>

          <div style={{ marginTop: '1.2rem', color: '#E8D5A3', fontSize: '0.85rem', opacity: 0.7, letterSpacing: '0.5em' }}>
            ✦ &nbsp; ✦ &nbsp; ✦
          </div>
        </div>

        {/* Final glowing heart animation with a beautiful wedding blessing */}
        <div className="fade-in-up delay-3" style={{ marginTop: '2.6rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
          <svg
            viewBox="0 0 80 74"
            fill="none"
            style={{ width: 64, height: 60, animation: 'finalHeartGlow 3.6s ease-in-out infinite' }}
            aria-label="Glowing heart blessing"
          >
            <defs>
              <radialGradient id="finalHeartGrad" cx="42%" cy="35%" r="72%">
                <stop offset="0%" stopColor="#FCE7EE" />
                <stop offset="55%" stopColor="#E89BB0" />
                <stop offset="100%" stopColor="#C9A84C" />
              </radialGradient>
            </defs>
            <circle cx="40" cy="36" r="32" fill="rgba(242,196,206,0.12)" stroke="rgba(232,213,163,0.45)" strokeWidth="0.8" />
            <path
              d="M40 57 C40 57 16 42.5 16 27.5 C16 20.6 21.3 15.5 27.8 15.5 C32.6 15.5 37 18.2 40 22.4 C43 18.2 47.4 15.5 52.2 15.5 C58.7 15.5 64 20.6 64 27.5 C64 42.5 40 57 40 57 Z"
              fill="url(#finalHeartGrad)"
              stroke="#E8D5A3"
              strokeWidth="1.2"
            />
          </svg>

          <p style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(0.95rem, 2.2vw, 1.15rem)',
            color: 'rgba(250,247,242,0.84)',
            maxWidth: 460,
            lineHeight: 1.75,
          }}>
            "May Allah unite your hearts in eternal love, serenity, and barakah — shining ever brighter under one sky."
          </p>
        </div>

        {/* Couple names closing */}
        <div className="fade-in-up delay-4" style={{ marginTop: '2.1rem' }}>
          <div style={{ fontFamily: 'var(--font-script)', fontSize: 'clamp(1.85rem,5.8vw,2.85rem)', color: '#FAE5EB', lineHeight: 1.15, whiteSpace: 'nowrap' }}>
            Muhammed Sinan
          </div>
          <div style={{ fontFamily: 'var(--font-script)', fontSize: 'clamp(1.4rem,4.2vw,2.1rem)', color: '#E8D5A3', lineHeight: 1 }}>
            &amp;
          </div>
          <div style={{ fontFamily: 'var(--font-script)', fontSize: 'clamp(1.85rem,5.8vw,2.85rem)', color: '#FAE5EB', lineHeight: 1.15, whiteSpace: 'nowrap' }}>
            Nasleena Nasrin
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.5rem,1.2vw,0.65rem)', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#E8D5A3', marginTop: '0.8rem', opacity: 0.85 }}>
            Saturday · 05 December 2026 · 01:00 PM
          </div>
        </div>

      </div>
    </section>
  )
}
