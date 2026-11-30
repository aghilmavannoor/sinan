import { useState } from 'react'

const LINKS = [
  { href: '#hero',      label: 'Invitation' },
  { href: '#couple',    label: 'Couple' },
  { href: '#details',   label: 'Date' },
  { href: '#countdown', label: 'Countdown' },
  { href: '#location',  label: 'Venue' },
  { href: '#closing',   label: 'Wishes' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 400,
      background: 'rgba(250, 247, 242, 0.88)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(201, 168, 76, 0.24)',
    }}>
      <nav style={{
        maxWidth: 1020,
        margin: '0 auto',
        padding: '0.7rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <a href="#hero" style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.82rem',
          letterSpacing: '0.26em',
          color: 'var(--burgundy)',
          textTransform: 'uppercase',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
        }}>
          <span>S</span>
          <span style={{ color: 'var(--gold)', fontSize: '0.75rem' }}>✦</span>
          <span>N</span>
        </a>

        {/* Desktop links */}
        <div className="nav-desktop">
          {LINKS.map(link => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="nav-toggle"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <span style={{ fontSize: '1.1rem', color: 'var(--burgundy)' }}>
            {open ? '✕' : '☰'}
          </span>
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="nav-mobile-drawer">
          {LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="nav-mobile-link"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
