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

function GoldPhotoCorner({ style }) {
  return (
    <svg
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      style={{ position: 'absolute', width: 18, height: 18, pointerEvents: 'none', zIndex: 4, ...style }}
    >
      <path d="M1 21 L1 1 L21 1" stroke="#C9A84C" strokeWidth="1.6" />
      <path d="M1 1 L11 1 L1 11 Z" fill="rgba(201,168,76,0.28)" />
    </svg>
  )
}

export default function CouplePortrait() {
  return (
    <div
      className="photo-frame-reveal"
      style={{
        margin: '0 auto 2.3rem',
        width: 'min(82vw, 308px)',
        perspective: '950px',
        position: 'relative',
      }}
    >
      {/* Soft champagne-pink aura behind keepsake card */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-14px',
          borderRadius: 20,
          background: 'radial-gradient(circle at 50% 45%, rgba(242,196,206,0.34) 0%, rgba(201,168,76,0.12) 55%, transparent 76%)',
          filter: 'blur(12px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* 3D Floating Heirloom Keepsake Photo Card */}
      <div
        className="couple-keepsake-card"
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '12px 12px 16px',
          background: 'linear-gradient(165deg, #FFFDF9 0%, #F7EFE4 100%)',
          border: '1.5px solid rgba(201, 168, 76, 0.56)',
          borderRadius: 6,
          boxShadow: '0 20px 46px rgba(139, 58, 82, 0.14), 0 4px 16px rgba(201, 168, 76, 0.18)',
        }}
      >
        {/* 4 Vintage Gold Album Corner Mounts */}
        <GoldPhotoCorner style={{ top: 7, left: 7 }} />
        <GoldPhotoCorner style={{ top: 7, right: 7, transform: 'scaleX(-1)' }} />
        <GoldPhotoCorner style={{ bottom: 54, left: 7, transform: 'scaleY(-1)' }} />
        <GoldPhotoCorner style={{ bottom: 54, right: 7, transform: 'scale(-1)' }} />

        {/* Diagonal delicate sakura accents */}
        <PortraitBlossom style={{ top: '-12px', right: '-10px' }} />
        <PortraitBlossom style={{ bottom: '42px', left: '-12px' }} />

        {/* Inner rectangular keepsake photo window */}
        <div
          style={{
            position: 'relative',
            borderRadius: 4,
            overflow: 'hidden',
            border: '1px solid rgba(201, 168, 76, 0.42)',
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
                'linear-gradient(to top, rgba(46,26,34,0.24) 0%, transparent 32%, transparent 82%, rgba(250,247,242,0.12) 100%)',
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
