import MoonDivider from './MoonDivider'

function InfoItem({ label, value }) {
  return (
    <div style={{ padding: '0.9rem 0.25rem', borderTop: '1px solid rgba(201,168,76,0.22)', textAlign: 'center' }}>
      <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 'clamp(0.45rem,1.1vw,0.58rem)', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.35rem' }}>
        {label}
      </span>
      <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(0.8rem,2vw,1.1rem)', color: 'var(--text-mid)', lineHeight: 1.45 }}>
        {value}
      </span>
    </div>
  )
}

/* December 2026 starts on Tuesday (1st = Tue). Empty slots for Sun, Mon = 2 */
const DEC_2026_DAYS = [
  null, null, 1, 2, 3, 4, 5,
  6, 7, 8, 9, 10, 11, 12,
  13, 14, 15, 16, 17, 18, 19,
  20, 21, 22, 23, 24, 25, 26,
  27, 28, 29, 30, 31,
]
const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

export default function WeddingDetails() {
  return (
    <section className="inv-section" id="details" style={{ background:'linear-gradient(180deg,#F5EFE6 0%,#FAF7F2 100%)' }}>
      <div className="section-container">
        <p className="section-eyebrow fade-in-up">Save the Date</p>
        <h2 className="section-heading fade-in-up">Wedding Details</h2>
        <p className="section-subheading fade-in-up">
          We joyfully invite you to celebrate their wedding ceremony. Your presence will make this day truly complete.
        </p>

        {/* Main calendar card */}
        <div className="photo-frame-reveal" style={{
          background:'rgba(255,255,255,0.78)',
          border:'1px solid rgba(201,168,76,0.34)',
          borderRadius:4,
          maxWidth:720,
          margin:'0 auto',
          padding:'clamp(2rem,5vw,3rem) clamp(1.4rem,4vw,2.5rem)',
          position:'relative',
          boxShadow:'0 10px 50px rgba(139,58,82,0.07), 0 2px 12px rgba(201,168,76,0.08)',
          backdropFilter:'blur(4px)',
        }}>
          <div style={{ position:'absolute', inset:8, border:'1px solid rgba(201,168,76,0.2)', borderRadius:2, pointerEvents:'none' }}/>

          <p style={{ fontFamily:'var(--font-display)', fontSize:'clamp(0.52rem,1.2vw,0.65rem)', letterSpacing:'0.5em', textTransform:'uppercase', color:'var(--gold)', marginBottom:'1.6rem' }}>
            ✦ &nbsp; Wedding Ceremony &nbsp; ✦
          </p>

          {/* Large date display */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'clamp(1rem,3vw,2.5rem)', flexWrap:'wrap', marginBottom:'0.8rem', fontFamily:'var(--font-serif)' }}>
            <div style={{ fontSize:'clamp(4.4rem,13vw,7.5rem)', fontWeight:300, color:'var(--burgundy)', lineHeight:1 }}>
              05
            </div>
            <div style={{ width:1, height:76, background:'linear-gradient(to bottom, transparent, rgba(201,168,76,0.45), transparent)', flexShrink:0 }}/>
            <div style={{ textAlign:'left' }}>
              <span style={{ display:'block', fontSize:'clamp(1.1rem,3vw,1.6rem)', textTransform:'uppercase', letterSpacing:'0.18em', color:'var(--text-mid)', fontWeight:500 }}>
                December
              </span>
              <span style={{ fontSize:'clamp(1rem,2.5vw,1.4rem)', color:'var(--gold)', letterSpacing:'0.3em' }}>
                2 0 2 6
              </span>
            </div>
          </div>

          {/* Day & time highlight */}
          <div style={{ display:'inline-block', padding:'0.45rem 1.8rem', border:'1px solid rgba(201,168,76,0.45)', marginBottom:'1.8rem', background:'rgba(250,247,242,0.75)' }}>
            <span style={{ fontFamily:'var(--font-display)', fontSize:'clamp(0.55rem,1.3vw,0.72rem)', letterSpacing:'0.35em', textTransform:'uppercase', color:'var(--burgundy)' }}>
              SATURDAY · 05 DECEMBER 2026 · AT 01:00 PM
            </span>
          </div>

          {/* Mini December 2026 Ivory Calendar */}
          <div style={{
            maxWidth: 320,
            margin: '0 auto 1.8rem',
            padding: '1rem 1.1rem',
            border: '1px solid rgba(201,168,76,0.24)',
            borderRadius: 4,
            background: 'rgba(250,247,242,0.6)',
          }}>
            <div style={{ fontFamily:'var(--font-display)', fontSize:'0.62rem', letterSpacing:'0.35em', color:'var(--gold)', marginBottom:'0.7rem' }}>
              DECEMBER 2026
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:'0.35rem', fontSize:'0.72rem' }}>
              {WEEKDAYS.map((w, idx) => (
                <div key={idx} style={{ fontFamily:'var(--font-display)', color:'var(--text-light)', padding:'0.2rem 0', fontSize:'0.6rem' }}>
                  {w}
                </div>
              ))}
              {DEC_2026_DAYS.map((day, idx) => {
                const isWedding = day === 5
                return (
                  <div key={idx} style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '0.92rem',
                    padding: '0.28rem 0',
                    borderRadius: '50%',
                    width: 28,
                    height: 28,
                    margin: '0 auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: isWedding ? 'var(--burgundy)' : 'transparent',
                    color: isWedding ? '#FAF7F2' : (day ? 'var(--text-mid)' : 'transparent'),
                    border: isWedding ? '1px solid var(--gold)' : 'none',
                    fontWeight: isWedding ? 600 : 400,
                    boxShadow: isWedding ? '0 0 12px rgba(139,58,82,0.35)' : 'none',
                  }}>
                    {day || ''}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Info grid — always 3 clean columns on both phone & system */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.4rem', marginTop: '0.5rem' }}>
            <InfoItem label="Day"   value="Saturday"/>
            <InfoItem label="Date"  value="05 December 2026"/>
            <InfoItem label="Time"  value="At 01:00 PM (IST)"/>
          </div>

          {/* Hijri date */}
          <div style={{ marginTop:'1.6rem', paddingTop:'1.4rem', borderTop:'1px solid rgba(201,168,76,0.2)', textAlign:'center' }}>
            <p style={{ fontFamily:'var(--font-display)', fontSize:'clamp(0.5rem,1.1vw,0.62rem)', letterSpacing:'0.4em', textTransform:'uppercase', color:'var(--gold)', marginBottom:'0.45rem' }}>
              Hijri Date
            </p>
            <p style={{ fontFamily:'Amiri,serif', fontSize:'clamp(1.35rem,3.5vw,2rem)', color:'var(--burgundy)', letterSpacing:'0.05em', direction:'rtl' }}>
              ٢٥ جمادى الآخرة ١٤٤٨ هـ
            </p>
          </div>

          <div style={{ marginTop:'1.4rem', color:'var(--gold)', fontSize:'0.85rem', opacity:0.55, letterSpacing:'0.5em' }}>
            ✦ &nbsp; ✦ &nbsp; ✦
          </div>
        </div>
      </div>

      <MoonDivider/>
    </section>
  )
}
