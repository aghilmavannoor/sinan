const LINKS = [
  { href: '#hero',      label: 'Invite' },
  { href: '#couple',    label: 'Couple' },
  { href: '#details',   label: 'Date' },
  { href: '#countdown', label: 'Timer' },
  { href: '#location',  label: 'Venue' },
  { href: '#closing',   label: 'Wishes' },
]

export default function Navbar() {
  return (
    <header style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 400,
      background: 'rgba(250, 247, 242, 0.9)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(201, 168, 76, 0.24)',
    }}>
      <nav className="unified-nav">
        <a href="#hero" className="nav-brand" aria-label="Muhammed Sinan and Nasleena Nasrin">
          <span>M</span>
          <span style={{ color: 'var(--gold)', fontSize: '0.7rem' }}>✦</span>
          <span>N</span>
        </a>

        <div className="nav-links-row">
          {LINKS.map(link => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
