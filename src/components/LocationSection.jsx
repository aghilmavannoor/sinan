import MoonDivider from './MoonDivider'

const VENUE = {
  name:    'Vadakkenecholi House',
  line1:   'Rampoyil, Madavoor',
  city:    'Kozhikode, Kerala, India',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vadakkenecholi+House+Rampoyil+Madavoor+Kozhikode+Kerala+India',
  embedUrl:'https://maps.google.com/maps?q=Vadakkenecholi+House,+Rampoyil,+Madavoor,+Kozhikode,+Kerala,+India&output=embed',
  calUrl:  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Muhammed+Sinan+%26+Nasleena+Nasrin+Wedding&dates=20261205T073000Z%2F20261205T113000Z&details=Wedding+Ceremony+at+Vadakkenecholi+House%2C+Rampoyil%2C+Madavoor%2C+Kozhikode%2C+Kerala%2C+India&location=Vadakkenecholi+House%2C+Rampoyil%2C+Madavoor%2C+Kozhikode%2C+Kerala%2C+India',
}

export default function LocationSection() {
  return (
    <section className="inv-section" id="location" style={{ background: 'linear-gradient(180deg,#FAF7F2 0%,#F5EFE6 100%)' }}>
      <svg className="branch-deco top-right bloom-on-scroll" width="180" height="150" viewBox="0 0 180 150" fill="none" aria-hidden="true" style={{ opacity: 0.45 }}>
        <path d="M0 150 Q55 90 100 60 Q138 36 180 15" stroke="#C4A09E" strokeWidth="2" fill="none" />
        <g className="bloom-flower">
          <circle cx="180" cy="15" r="8"   fill="#F5D0D8" />
          <circle cx="173" cy="9"  r="5.5" fill="#F2C4CE" />
          <circle cx="187" cy="9"  r="5.5" fill="#F2C4CE" />
          <circle cx="170" cy="18" r="5"   fill="#FAD5DD" />
          <circle cx="190" cy="18" r="5"   fill="#FAD5DD" />
          <circle cx="180" cy="6"  r="3.5" fill="#F5D0D8" />
          <circle cx="180" cy="13" r="2.5" fill="#C9A84C" opacity="0.7" />
        </g>
      </svg>

      <div className="section-container">
        <p className="section-eyebrow fade-in-up">Where Love Begins</p>
        <h2 className="section-heading fade-in-up">Venue &amp; Location</h2>

        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>

          <div className="photo-frame-reveal" style={{
            background: 'rgba(255,255,255,0.75)',
            border: '1px solid rgba(201,168,76,0.32)',
            borderRadius: 4,
            padding: '2rem',
            marginBottom: '1.5rem',
            boxShadow: '0 8px 40px rgba(139,58,82,0.06)',
            backdropFilter: 'blur(4px)',
            position: 'relative',
          }}>
            <div style={{ position: 'absolute', inset: 7, border: '1px solid rgba(201,168,76,0.18)', borderRadius: 2, pointerEvents: 'none' }} />

            <svg viewBox="0 0 36 48" fill="none" style={{ width: 36, height: 48, margin: '0 auto 0.8rem' }}>
              <path d="M18 2 C28 2 34 10 34 18 C34 30 18 46 18 46 C18 46 2 30 2 18 C2 10 8 2 18 2Z" fill="#8B3A52" />
              <circle cx="18" cy="18" r="8" fill="#FAF7F2" />
              <path d="M18 13 Q22 15 23 18 Q22 21 18 23 Q20.5 21 20.5 18 Q20.5 15 18 13Z" fill="#C9A84C" opacity="0.9" />
            </svg>

            <div style={{ fontFamily: 'var(--font-script)', fontSize: 'clamp(1.9rem,5vw,2.8rem)', color: 'var(--burgundy)', marginBottom: '0.45rem' }}>
              Vadakkenecholi House
            </div>

            <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(0.95rem,2vw,1.15rem)', color: 'var(--text-mid)', lineHeight: 1.8, marginBottom: '1.4rem' }}>
              Rampoyil, Madavoor<br />
              Kozhikode, Kerala, India
            </p>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a className="burg-btn" href={VENUE.mapsUrl} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 20 20" fill="none" style={{ width: 14, height: 14 }}>
                  <path d="M10 2 C13.9 2 17 5.1 17 9 C17 14 10 19 10 19 C10 19 3 14 3 9 C3 5.1 6.1 2 10 2Z" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="10" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                Get Directions
              </a>
              <a className="gold-btn" href={VENUE.calUrl} target="_blank" rel="noopener noreferrer" style={{ animation: 'none' }}>
                <svg viewBox="0 0 20 20" fill="none" style={{ width: 13, height: 13 }}>
                  <rect x="2" y="4" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="6" y1="2" x2="6" y2="6"   stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="14" y1="2" x2="14" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="2" y1="9" x2="18" y2="9"  stroke="currentColor" strokeWidth="1.2" />
                </svg>
                Add to Calendar
              </a>
            </div>
          </div>

          <div className="photo-frame-reveal" style={{
            border: '1px solid rgba(201,168,76,0.32)',
            borderRadius: 4,
            overflow: 'hidden',
            height: 'clamp(220px,40vw,320px)',
            boxShadow: '0 8px 32px rgba(139,58,82,0.08)',
            background: '#EFE6DB',
          }}>
            <iframe
              title="Wedding Venue Location — Vadakkenecholi House, Rampoyil, Madavoor, Kozhikode, Kerala"
              src={VENUE.embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </div>

      <MoonDivider />
    </section>
  )
}
