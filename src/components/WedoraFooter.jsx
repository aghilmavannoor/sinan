export default function WedoraFooter() {
  return (
    <footer className="app-footer" style={{ paddingBottom: '5.5rem' }}>
      <p style={{ marginBottom: '2rem', color: 'var(--text-light)' }}>
        ✦ &nbsp; Muhammed Sinan &amp; Nasleena Nasrin &nbsp;·&nbsp; 05 December 2026 &nbsp;·&nbsp; Kozhikode, Kerala &nbsp; ✦
      </p>

      {/* Delicate divider */}
      <div style={{
        width: 'min(260px, 70%)',
        height: 1,
        margin: '0 auto 1.8rem',
        background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.45), transparent)',
      }} />

      {/* WEDORA Studio Credit */}
      <div style={{
        maxWidth: 460,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.55rem',
        letterSpacing: 'normal',
        textTransform: 'none',
      }}>
        {/* Gold W + star logo mark inspired by card */}
        <svg viewBox="0 0 64 46" fill="none" style={{ width: 46, height: 34, margin: '0 auto' }} aria-hidden="true">
          <defs>
            <linearGradient id="wedoraGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E6CE85" />
              <stop offset="50%" stopColor="#C9A84C" />
              <stop offset="100%" stopColor="#A98229" />
            </linearGradient>
          </defs>
          {/* 4-point star at top */}
          <path d="M32 2 L33.6 7.4 L39 9 L33.6 10.6 L32 16 L30.4 10.6 L25 9 L30.4 7.4 Z" fill="url(#wedoraGold)" />
          {/* Stylized ribbon W */}
          <path
            d="M10 14 L22 41 L32 22 L42 41 L54 14"
            stroke="url(#wedoraGold)"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>

        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.05rem, 2.8vw, 1.35rem)',
          letterSpacing: '0.32em',
          color: '#3A2A2E',
          fontWeight: 500,
        }}>
          WEDORA
        </div>

        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.54rem',
          letterSpacing: '0.26em',
          color: '#B08D3B',
          textTransform: 'uppercase',
        }}>
          Your Love Story. Beautifully Online.
        </p>

        <p style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: '0.92rem',
          color: 'var(--text-mid)',
          marginTop: '0.4rem',
        }}>
          Chat with WEDORA
        </p>

        {/* Contact Us WhatsApp link (9400668837) */}
        <a
          href="https://wa.me/919400668837"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Us on WhatsApp 9400668837"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1.25rem',
            borderRadius: 30,
            border: '1px solid rgba(201,168,76,0.35)',
            background: 'rgba(255,255,255,0.75)',
            color: '#2E1A22',
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: '0.72rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)'
            e.currentTarget.style.boxShadow = '0 4px 16px rgba(37,211,102,0.22)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = ''
            e.currentTarget.style.boxShadow = ''
          }}
        >
          <svg viewBox="0 0 24 24" fill="#25D366" style={{ width: 18, height: 18, flexShrink: 0 }} aria-hidden="true">
            <path d="M12.004 2C6.477 2 2.004 6.473 2.004 12c0 1.989.572 3.842 1.562 5.408L2 22l4.741-1.544A9.954 9.954 0 0012.004 22C17.531 22 22 17.527 22 12S17.531 2 12.004 2z" />
            <path
              fill="#FFFFFF"
              d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
            />
          </svg>
          <span>Contact Us</span>
        </a>

        {/* Website link */}
        <a
          href="https://wedora-collection.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.18em',
            color: 'var(--burgundy)',
            marginTop: '0.35rem',
            borderBottom: '1.5px solid rgba(139,58,82,0.35)',
            paddingBottom: '2px',
          }}
        >
          wedora-collection
        </a>
      </div>
    </footer>
  )
}
