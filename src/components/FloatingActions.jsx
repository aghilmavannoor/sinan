const WA_MSG = encodeURIComponent(
`✨ Wedding Invitation ✨

Muhammed Sinan & Nasleena Nasrin
invite you to celebrate their Wedding Ceremony!

📅 Saturday, 05 December 2026
🕐 At 01:00 PM
📍 Vadakkenecholi House, Rampoyil, Madavoor, Kozhikode, Kerala, India

بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
Your presence will be our greatest blessing. 🌸`
)

const CAL_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=Muhammed+Sinan+%26+Nasleena+Nasrin+Wedding' +
  '&dates=20261205T073000Z%2F20261205T113000Z' +
  '&details=Wedding+Ceremony+%E2%80%94+Vadakkenecholi+House%2C+Rampoyil%2C+Madavoor%2C+Kozhikode%2C+Kerala%2C+India' +
  '&location=Vadakkenecholi+House%2C+Rampoyil%2C+Madavoor%2C+Kozhikode%2C+Kerala%2C+India'

const btn = {
  display:'flex', alignItems:'center', gap:'0.5rem',
  padding:'0.72rem 1.15rem',
  border:'none', borderRadius:40,
  cursor:'pointer',
  fontFamily:'var(--font-display)',
  fontSize:'clamp(0.52rem,1.2vw,0.62rem)',
  letterSpacing:'0.22em',
  textTransform:'uppercase',
  transition:'transform 0.25s, box-shadow 0.25s',
  textDecoration:'none',
  whiteSpace:'nowrap',
}

export default function FloatingActions() {
  return (
    <div style={{
      position:'fixed',
      bottom: '1.2rem',
      right: '1.2rem',
      display:'flex',
      flexDirection:'column',
      alignItems:'flex-end',
      gap:'0.65rem',
      zIndex: 998,
    }}>
      <a
        href={`https://wa.me/?text=${WA_MSG}`}
        target="_blank"
        rel="noopener noreferrer"
        title="Share on WhatsApp"
        style={{ ...btn, background:'#25D366', color:'#fff', boxShadow:'0 4px 18px rgba(37,211,102,0.4)' }}
        onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(37,211,102,0.55)'}}
        onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 4px 18px rgba(37,211,102,0.4)'}}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width:15,height:15,flexShrink:0 }}>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12.004 2C6.477 2 2.004 6.473 2.004 12c0 1.989.572 3.842 1.562 5.408L2 22l4.741-1.544A9.954 9.954 0 0012.004 22C17.531 22 22 17.527 22 12S17.531 2 12.004 2zm0 18.154a8.138 8.138 0 01-4.147-1.132l-.298-.176-3.085 1.005 1.03-3.004-.194-.309A8.111 8.111 0 013.892 12c0-4.473 3.639-8.112 8.112-8.112 4.474 0 8.112 3.639 8.112 8.112 0 4.474-3.638 8.154-8.112 8.154z"/>
        </svg>
        Share
      </a>

      <a
        href={CAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="Add to Google Calendar"
        style={{ ...btn, background:'rgba(201,168,76,0.95)', color:'#2E1A22', boxShadow:'0 4px 18px rgba(201,168,76,0.4)' }}
        onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(201,168,76,0.55)'}}
        onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 4px 18px rgba(201,168,76,0.4)'}}
      >
        <svg viewBox="0 0 20 20" fill="none" style={{ width:14,height:14,flexShrink:0 }}>
          <rect x="2" y="4" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.6"/>
          <line x1="6" y1="2" x2="6" y2="6"   stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          <line x1="14" y1="2" x2="14" y2="6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          <line x1="2" y1="9" x2="18" y2="9"  stroke="currentColor" strokeWidth="1.2"/>
          <circle cx="10" cy="13.5" r="1.5" fill="currentColor"/>
        </svg>
        Calendar
      </a>
    </div>
  )
}
