import couplePhoto from '../assets/couple-photo.jpg'

function PortraitBlossom({ style }) {
  return (
    <svg
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      style={{ position: 'absolute', width: 34, height: 34, pointerEvents: 'none', zIndex: 4, ...style }}
    >
      <g className="bloom-flower">
        {[0, 72, 144, 216, 288].map((deg, idx) => (
          <ellipse
            key={deg}
            cx="21"
            cy="12"
            rx="5.2"
            ry="8.2"
            fill={idx % 2 === 0 ? '#F7D2DC' : '#F2BAC8'}
            transform={`rotate(${deg} 21 21)`}
          />
        ))}
        <circle cx="21" cy="21" r="3.4" fill="#E8D5A3" />
        <circle cx="21" cy="21" r="1.7" fill="#C9A84C" />
      </g>
    </svg>
  )
}

export default function CouplePortrait() {
  return (
    <div
      className="photo-frame-reveal"
      style={{
        margin: '0 auto 2.3rem',
        width: 'min(82vw, 300px)',
        position: 'relative',
      }}
    >
      {/* Soft champagne-pink aura behind frame */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-14px',
          borderRadius: '185px 185px 24px 24px',
          background: 'radial-gradient(circle at 50% 40%, rgba(242,196,206,0.34) 0%, rgba(201,168,76,0.12) 52%, transparent 74%)',
          filter: 'blur(12px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Arch Mat Frame */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '10px 10px 14px',
          background: 'linear-gradient(165deg, #FFFDF9 0%, #F7EFE4 100%)',
          border: '1.5px solid rgba(201, 168, 76, 0.56)',
          borderRadius: '165px 165px 14px 14px',
          boxShadow: '0 18px 46px rgba(139, 58, 82, 0.14), 0 4px 16px rgba(201, 168, 76, 0.18)',
        }}
      >
        {/* Crowning Crescent Moon at Arch Peak */}
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-16px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 30,
            height: 30,
            zIndex: 5,
            pointerEvents: 'none',
            animation: 'moonAuraPulse 4.5s ease-in-out infinite',
          }}
        >
          <path d="M18 4 Q27 9 29 18 Q27 27 18 32 Q24 27 24 18 Q24 9 18 4 Z" fill="#C9A84C" />
        </svg>

        {/* Diagonal delicate sakura accents */}
        <PortraitBlossom style={{ top: '28px', left: '-10px' }} />
        <PortraitBlossom style={{ bottom: '38px', right: '-10px' }} />

        {/* Inner gold-trimmed arch photo window */}
        <div
          style={{
            position: 'relative',
            borderRadius: '154px 154px 10px 10px',
            overflow: 'hidden',
            border: '1px solid rgba(201, 168, 76, 0.45)',
            aspectRatio: '3 / 4',
            background: '#F4EAE0',
          }}
        >
          <img
            src={couplePhoto}
            alt="Muhammed Sinan and Nasleena Nasrin"
            loading="lazy"
            className="couple-portrait-img"
          />

          {/* Soft romantic vignette */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to top, rgba(46,26,34,0.26) 0%, transparent 32%, transparent 82%, rgba(250,247,242,0.14) 100%)',
              pointerEvents: 'none',
            }}
          />

          {/* Gentle diagonal shimmer sweep */}
          <div aria-hidden="true" className="couple-portrait-shimmer" />
        </div>

        {/* Caption beneath portrait */}
        <div style={{ marginTop: '0.85rem', textAlign: 'center' }}>
          <div
            style={{
              fontFamily: 'var(--font-script)',
              fontSize: 'clamp(1.45rem, 4.5vw, 1.85rem)',
              color: 'var(--burgundy)',
              lineHeight: 1.15,
              whiteSpace: 'nowrap',
            }}
          >
            Sinan &amp; Nasleena
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.5rem',
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              marginTop: '0.25rem',
            }}
          >
            ✦ &nbsp; Forever Together &nbsp; ✦
          </div>
        </div>
      </div>
    </div>
  )
}
