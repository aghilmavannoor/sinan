import MoonDivider from './MoonDivider'

function FloralCorner({ delay = '0s' }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" style={{ width: '100%', height: '100%' }}>
      <line x1="0" y1="0" x2="120" y2="0" stroke="#C9A84C" strokeWidth="0.9" opacity="0.5" />
      <line x1="0" y1="0" x2="0" y2="120" stroke="#C9A84C" strokeWidth="0.9" opacity="0.5" />
      <path d="M0 0 Q48 18 75 75 Q88 105 95 120" stroke="#C9A84C" strokeWidth="1.1" fill="none" opacity="0.5" />
      <path d="M48 18 Q78 8 108 18" stroke="#C9A84C" strokeWidth="0.9" fill="none" opacity="0.4" />

      <g className="bloom-flower" style={{ transitionDelay: delay }}>
        <circle cx="108" cy="18" r="6.5" fill="#F5D0D8" opacity="0.9" />
        <circle cx="101" cy="12" r="4.5" fill="#F2C4CE" opacity="0.9" />
        <circle cx="115" cy="12" r="4.5" fill="#F2C4CE" opacity="0.9" />
        <circle cx="99"  cy="20" r="4"   fill="#FAD5DD" opacity="0.9" />
        <circle cx="117" cy="20" r="4"   fill="#FAD5DD" opacity="0.9" />
        <circle cx="108" cy="10" r="3"   fill="#F5D0D8" opacity="0.9" />
        <circle cx="108" cy="17" r="2.2" fill="#C9A84C" opacity="0.7" />
      </g>

      <g className="bloom-flower" style={{ transitionDelay: delay }}>
        <circle cx="75"  cy="75" r="5.5" fill="#F5D0D8" opacity="0.8" />
        <circle cx="69"  cy="70" r="3.8" fill="#F2C4CE" opacity="0.8" />
        <circle cx="81"  cy="70" r="3.8" fill="#F2C4CE" opacity="0.8" />
        <circle cx="67"  cy="78" r="3.5" fill="#FAD5DD" opacity="0.8" />
        <circle cx="83"  cy="78" r="3.5" fill="#FAD5DD" opacity="0.8" />
        <circle cx="75"  cy="67" r="2.5" fill="#F5D0D8" opacity="0.8" />
        <circle cx="75"  cy="74" r="1.9" fill="#C9A84C" opacity="0.6" />
      </g>

      <ellipse cx="116" cy="28" rx="5.5" ry="2.4" fill="#9BAD9A" opacity="0.38" transform="rotate(28 116 28)" />
      <ellipse cx="82"  cy="65" rx="5"   ry="2.2" fill="#9BAD9A" opacity="0.33" transform="rotate(-20 82 65)" />
    </svg>
  )
}

function FloatingPinkHeart({ style, size = 16, duration = '4.8s', delay = '0s' }) {
  return (
    <svg
      viewBox="0 0 24 22"
      aria-hidden="true"
      style={{
        position: 'absolute',
        width: size,
        height: size,
        pointerEvents: 'none',
        animation: `floatHeart ${duration} ease-in-out ${delay} infinite`,
        ...style,
      }}
    >
      <path
        d="M12 20.5 C12 20.5 2 13.8 2 7.2 C2 4.1 4.4 2 7.2 2 C9.2 2 11 3.1 12 4.8 C13 3.1 14.8 2 16.8 2 C19.6 2 22 4.1 22 7.2 C22 13.8 12 20.5 12 20.5 Z"
        fill="#F2C4CE"
        stroke="#E49CB0"
        strokeWidth="0.9"
      />
    </svg>
  )
}

/* Two hearts slowly moving together and merging into one glowing heart */
function MergingHeartsAnimation() {
  return (
    <div style={{ margin: '1.35rem auto 0.2rem', height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 180 56" fill="none" style={{ width: 180, height: 52, overflow: 'visible' }} aria-label="Two hearts uniting into one glowing heart">
        <defs>
          <radialGradient id="mergedHeartGrad" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FADAE2" />
            <stop offset="55%" stopColor="#E89CB0" />
            <stop offset="100%" stopColor="#C9A84C" />
          </radialGradient>
        </defs>

        {/* Left heart gliding right */}
        <g style={{ transformOrigin: '90px 28px', animation: 'mergeLeftHeart 6.2s ease-in-out infinite' }}>
          <path
            d="M90 42 C90 42 73 31.5 73 20.5 C73 15.6 76.8 12 81.5 12 C84.9 12 88 13.9 90 16.9 C92 13.9 95.1 12 98.5 12 C103.2 12 107 15.6 107 20.5 C107 31.5 90 42 90 42 Z"
            fill="#F2C4CE"
            stroke="#C9A84C"
            strokeWidth="1"
          />
        </g>

        {/* Right heart gliding left */}
        <g style={{ transformOrigin: '90px 28px', animation: 'mergeRightHeart 6.2s ease-in-out infinite' }}>
          <path
            d="M90 42 C90 42 73 31.5 73 20.5 C73 15.6 76.8 12 81.5 12 C84.9 12 88 13.9 90 16.9 C92 13.9 95.1 12 98.5 12 C103.2 12 107 15.6 107 20.5 C107 31.5 90 42 90 42 Z"
            fill="#E8A5B5"
            stroke="#C9A84C"
            strokeWidth="1"
          />
        </g>

        {/* Unified glowing heart */}
        <g style={{ transformOrigin: '90px 28px', animation: 'mergedGlowHeart 6.2s ease-in-out infinite' }}>
          <path
            d="M90 45 C90 45 70 32.5 70 19.5 C70 13.8 74.4 9.5 79.8 9.5 C83.8 9.5 87.4 11.8 90 15.3 C92.6 11.8 96.2 9.5 100.2 9.5 C105.6 9.5 110 13.8 110 19.5 C110 32.5 90 45 90 45 Z"
            fill="url(#mergedHeartGrad)"
            stroke="#C9A84C"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="inv-section" id="hero" style={{ background: 'radial-gradient(ellipse at 50% 0%, #FFF5EE 0%, #FAF7F2 70%)', paddingTop: '6.2rem' }}>
      <div className="section-container">

        <div
          className="photo-frame-reveal"
          style={{
            display: 'inline-block',
            position: 'relative',
            padding: 'clamp(2.2rem,5vw,3.6rem) clamp(1.5rem,4vw,3.2rem)',
            maxWidth: 680,
            width: '100%',
            background: 'rgba(255, 252, 248, 0.52)',
            border: '1px solid rgba(201, 168, 76, 0.24)',
            borderRadius: 6,
            boxShadow: '0 14px 48px rgba(139, 58, 82, 0.06)',
          }}
        >
          {/* Floating pink love hearts around the couple's names */}
          <FloatingPinkHeart size={15} duration="4.4s" delay="0s"    style={{ top: '34%', left: '7%' }} />
          <FloatingPinkHeart size={12} duration="5.1s" delay="0.6s"  style={{ top: '48%', left: '11%' }} />
          <FloatingPinkHeart size={14} duration="4.7s" delay="1.2s"  style={{ top: '62%', left: '8%' }} />
          <FloatingPinkHeart size={14} duration="4.9s" delay="0.3s"  style={{ top: '36%', right: '8%' }} />
          <FloatingPinkHeart size={11} duration="5.3s" delay="0.9s"  style={{ top: '52%', right: '11%' }} />
          <FloatingPinkHeart size={15} duration="4.5s" delay="1.4s"  style={{ top: '64%', right: '7%' }} />

          {/* Floral frame corners (bloom on scroll/enter) */}
          {[
            { pos: 'tl', delay: '0.05s', style: { top: 0, left: 0, width: 120, height: 120 } },
            { pos: 'tr', delay: '0.15s', style: { top: 0, right: 0, width: 120, height: 120, transform: 'scaleX(-1)' } },
            { pos: 'bl', delay: '0.25s', style: { bottom: 0, left: 0, width: 120, height: 120, transform: 'scaleY(-1)' } },
            { pos: 'br', delay: '0.35s', style: { bottom: 0, right: 0, width: 120, height: 120, transform: 'scale(-1)' } },
          ].map(({ pos, delay, style }) => (
            <div key={pos} style={{ position: 'absolute', ...style, pointerEvents: 'none' }}>
              <FloralCorner delay={delay} />
            </div>
          ))}

          {/* Islamic opening */}
          <div style={{ fontFamily: 'Amiri,serif', fontSize: 'clamp(1.55rem,4vw,2.35rem)', color: '#B89235', marginBottom: '0.35rem', lineHeight: 1.4 }}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>

          <p className="section-eyebrow" style={{ marginBottom: '0.9rem', letterSpacing: '0.36em' }}>
            IN THE NAME OF ALLAH · THE MOST MERCIFUL
          </p>

          <p className="section-eyebrow" style={{ marginBottom: '0.5rem', color: 'var(--text-light)' }}>
            TOGETHER WITH THEIR FAMILIES
          </p>

          {/* Animated reveal of couple's names (always single line from frame 0) */}
          <div style={{ marginBottom: '0.2rem', position: 'relative', zIndex: 2 }}>
            <div className="name-reveal name-reveal-delay-1" style={{ fontFamily: 'var(--font-script)', fontSize: 'clamp(1.95rem,6.5vw,3.85rem)', color: 'var(--burgundy)', lineHeight: 1.15, whiteSpace: 'nowrap' }}>
              Muhammed Sinan
            </div>
            <div className="name-reveal name-reveal-delay-2" style={{ fontFamily: 'var(--font-script)', fontSize: 'clamp(1.55rem,4.5vw,2.8rem)', color: 'var(--gold)', lineHeight: 1 }}>
              &amp;
            </div>
            <div className="name-reveal name-reveal-delay-3" style={{ fontFamily: 'var(--font-script)', fontSize: 'clamp(1.95rem,6.5vw,3.85rem)', color: 'var(--burgundy)', lineHeight: 1.15, whiteSpace: 'nowrap' }}>
              Nasleena Nasrin
            </div>
          </div>

          <p style={{
            fontFamily: 'var(--font-serif)', fontStyle: 'italic',
            fontSize: 'clamp(0.95rem,2.2vw,1.18rem)', color: 'var(--text-mid)',
            marginTop: '0.85rem', letterSpacing: '0.08em', lineHeight: 1.7
          }}>
            Invite You to Celebrate Their Wedding Ceremony
          </p>

          {/* Two hearts moving together & merging into one glowing heart */}
          <MergingHeartsAnimation />
        </div>
      </div>

      <MoonDivider />
    </section>
  )
}
