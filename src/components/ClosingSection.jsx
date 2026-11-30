import MoonDivider from './MoonDivider'

export default function ClosingSection() {
  return (
    <section
      className="inv-section"
      id="closing"
      style={{
        background: 'linear-gradient(180deg,#F5EFE6 0%,#FAF7F2 100%)',
        paddingBottom: '5.5rem',
        position: 'relative',
      }}
    >
      {/* Blooming cherry blossom branch decor left */}
      <svg className="branch-deco bottom-left bloom-on-scroll" width="280" height="300" viewBox="0 0 280 300" fill="none" aria-hidden="true" style={{ opacity: 0.48 }}>
        <path d="M0 300 Q75 215 128 155 Q168 100 210 50" stroke="#C4A09E" strokeWidth="2.3" fill="none" />
        <path d="M128 155 Q170 138 210 128" stroke="#C4A09E" strokeWidth="1.6" fill="none" opacity="0.7" />
        {[[210, 50, 10], [210, 128, 8.5], [150, 195, 8], [75, 268, 7]].map(([cx, cy, r], i) => (
          <g key={i} className="bloom-flower" style={{ transitionDelay: `${0.08 * i}s` }} opacity="0.88">
            <circle cx={cx} cy={cy} r={r} fill="#F5D0D8" />
            <circle cx={cx - r * 0.8} cy={cy - r * 0.7} r={r * 0.65} fill="#F2C4CE" />
            <circle cx={cx + r * 0.8} cy={cy - r * 0.7} r={r * 0.65} fill="#F2C4CE" />
            <circle cx={cx - r * 0.9} cy={cy + r * 0.4} r={r * 0.6}  fill="#FAD5DD" />
            <circle cx={cx + r * 0.9} cy={cy + r * 0.4} r={r * 0.6}  fill="#FAD5DD" />
            <circle cx={cx}       cy={cy - r}      r={r * 0.45} fill="#F5D0D8" />
            <circle cx={cx}       cy={cy}          r={r * 0.3}  fill="#C9A84C" opacity="0.7" />
          </g>
        ))}
      </svg>

      {/* Blooming cherry blossom branch decor right */}
      <svg className="branch-deco bottom-right bloom-on-scroll" width="280" height="300" viewBox="0 0 280 300" fill="none" aria-hidden="true" style={{ opacity: 0.48 }}>
        <path d="M0 300 Q75 215 128 155 Q168 100 210 50" stroke="#C4A09E" strokeWidth="2.3" fill="none" />
        <path d="M128 155 Q170 138 210 128" stroke="#C4A09E" strokeWidth="1.6" fill="none" opacity="0.7" />
        {[[210, 50, 10], [210, 128, 8.5], [150, 195, 8]].map(([cx, cy, r], i) => (
          <g key={i} className="bloom-flower" style={{ transitionDelay: `${0.08 * i}s` }} opacity="0.85">
            <circle cx={cx} cy={cy} r={r} fill="#F5D0D8" />
            <circle cx={cx - r * 0.8} cy={cy - r * 0.7} r={r * 0.65} fill="#F2C4CE" />
            <circle cx={cx + r * 0.8} cy={cy - r * 0.7} r={r * 0.65} fill="#F2C4CE" />
            <circle cx={cx - r * 0.9} cy={cy + r * 0.4} r={r * 0.6}  fill="#FAD5DD" />
            <circle cx={cx + r * 0.9} cy={cy + r * 0.4} r={r * 0.6}  fill="#FAD5DD" />
            <circle cx={cx}       cy={cy - r}      r={r * 0.45} fill="#F5D0D8" />
            <circle cx={cx}       cy={cy}          r={r * 0.3}  fill="#C9A84C" opacity="0.7" />
          </g>
        ))}
      </svg>

      {/* Glowing Crescent Moon top (#6) */}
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
        <path d="M36 10 Q54 17 58 36 Q54 55 36 62 Q50 55 50 36 Q50 17 36 10Z" fill="#C9A84C" />
        <circle cx="40" cy="23" r="1.4" fill="rgba(250,247,242,0.7)" />
        <circle cx="45" cy="35" r="0.9" fill="rgba(250,247,242,0.55)" />
      </svg>

      <div className="section-container" style={{ paddingTop: '3.5rem' }}>

        <div className="fade-in-up" style={{ marginTop: '3rem', fontFamily: 'Amiri,serif', fontSize: 'clamp(1.6rem,4.5vw,2.6rem)', color: 'var(--gold)', opacity: 0.8 }}>
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </div>

        <p className="section-eyebrow fade-in-up delay-1" style={{ marginTop: '1rem' }}>With Love &amp; Gratitude</p>
        <h2 className="section-heading fade-in-up delay-1">A Heartfelt Welcome</h2>

        <p className="fade-in-up delay-2" style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: 'clamp(1rem,2.5vw,1.3rem)',
          color: 'var(--text-mid)',
          maxWidth: 560,
          margin: '0 auto 1.6rem',
          lineHeight: 1.9,
        }}>
          "May Allah bless your union with love, mercy and endless happiness. May your home be filled with peace, joy and the light of faith."
        </p>

        <MoonDivider />

        {/* Best compliments */}
        <div className="photo-frame-reveal" style={{
          background: 'rgba(255,255,255,0.72)',
          border: '1px solid rgba(201,168,76,0.32)',
          borderRadius: 4,
          padding: '2rem 1.5rem',
          maxWidth: 580,
          margin: '1.8rem auto 0',
          position: 'relative',
          backdropFilter: 'blur(4px)',
          boxShadow: '0 8px 36px rgba(139,58,82,0.06)',
        }}>
          <div style={{ position: 'absolute', inset: 7, border: '1px solid rgba(201,168,76,0.16)', borderRadius: 2, pointerEvents: 'none' }} />

          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.55rem,1.3vw,0.68rem)', letterSpacing: '0.45em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
            Best Compliments From
          </p>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.1rem,2.8vw,1.45rem)', color: 'var(--burgundy)', lineHeight: 1.6, letterSpacing: '0.04em' }}>
            Ahmed Adnan, Ayishabi, Hamsa,
          </p>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(0.9rem,2vw,1.15rem)', color: 'var(--text-mid)', marginTop: '0.25rem' }}>
            Friends &amp; Relatives
          </p>

          <div style={{ marginTop: '1.2rem', color: 'var(--gold)', fontSize: '0.85rem', opacity: 0.6, letterSpacing: '0.5em' }}>
            ✦ &nbsp; ✦ &nbsp; ✦
          </div>
        </div>

        {/* Final glowing heart animation with a beautiful wedding blessing (#14) */}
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
            <circle cx="40" cy="36" r="32" fill="rgba(242,196,206,0.16)" stroke="rgba(201,168,76,0.35)" strokeWidth="0.8" />
            <path
              d="M40 57 C40 57 16 42.5 16 27.5 C16 20.6 21.3 15.5 27.8 15.5 C32.6 15.5 37 18.2 40 22.4 C43 18.2 47.4 15.5 52.2 15.5 C58.7 15.5 64 20.6 64 27.5 C64 42.5 40 57 40 57 Z"
              fill="url(#finalHeartGrad)"
              stroke="#C9A84C"
              strokeWidth="1.2"
            />
          </svg>

          <p style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(0.95rem, 2.2vw, 1.15rem)',
            color: 'var(--text-mid)',
            maxWidth: 460,
            lineHeight: 1.75,
          }}>
            "May Allah unite your hearts in eternal love, serenity, and barakah — shining ever brighter under one sky."
          </p>
        </div>

        {/* Couple names closing */}
        <div className="fade-in-up delay-4" style={{ marginTop: '2.1rem' }}>
          <div style={{ fontFamily: 'var(--font-script)', fontSize: 'clamp(2rem,5.5vw,3.5rem)', color: 'var(--burgundy)', opacity: 0.78, lineHeight: 1.1 }}>
            Muhammed Sinan &amp; Nasleena Nasrin
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.5rem,1.2vw,0.65rem)', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--gold)', marginTop: '0.8rem', opacity: 0.8 }}>
            Saturday · 05 December 2026 · 01:00 PM
          </div>
        </div>

      </div>
    </section>
  )
}
