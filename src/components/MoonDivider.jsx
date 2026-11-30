/* Minimalist Celestial & Subtle Blossom Transition Divider */
export default function MoonDivider({ color = '#C9A84C', opacity = 0.72 }) {
  const s = `rgba(${hexToRgb(color)},${opacity})`
  const petalFill = color === '#FAF7F2' ? 'rgba(250,229,235,0.75)' : '#F5D0D8'

  return (
    <div className="bloom-on-scroll" style={{ textAlign: 'center', margin: '2.2rem auto 0.4rem', lineHeight: 0 }}>
      <svg viewBox="0 0 420 36" fill="none" width="100%" style={{ maxWidth: 380, margin: '0 auto' }} aria-hidden="true">
        <path d="M24 18 Q92 14 156 18" stroke={s} strokeWidth="0.9" fill="none" />
        <path d="M396 18 Q328 14 264 18" stroke={s} strokeWidth="0.9" fill="none" />

        {/* Subtle tiny sage leaves */}
        <ellipse cx="144" cy="20" rx="5" ry="2" fill="#9BAD9A" opacity="0.45" transform="rotate(-18 144 20)" />
        <ellipse cx="276" cy="20" rx="5" ry="2" fill="#9BAD9A" opacity="0.45" transform="rotate(18 276 20)" />

        {/* Minimalist tiny side buds */}
        <g className="bloom-flower" transform="translate(158, 18)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} cx="0" cy="-3.4" rx="2.1" ry="3.4" fill={petalFill} transform={`rotate(${deg})`} />
          ))}
          <circle cx="0" cy="0" r="1.4" fill={s} />
        </g>
        <g className="bloom-flower" transform="translate(262, 18)" style={{ transitionDelay: '0.1s' }}>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} cx="0" cy="-3.4" rx="2.1" ry="3.4" fill={petalFill} transform={`rotate(${deg})`} />
          ))}
          <circle cx="0" cy="0" r="1.4" fill={s} />
        </g>

        {/* Center crescents & star */}
        <path d="M184 18 Q193 10 202 18 Q197 13 191 13 Q185 13 184 18 Z" fill={s} />
        <path d="M210 11 L213 18 L210 25 L207 18 Z" fill={s} opacity="0.9" />
        <path d="M236 18 Q227 10 218 18 Q223 13 229 13 Q235 13 236 18 Z" fill={s} />
      </svg>
    </div>
  )
}

function hexToRgb(hex) {
  if (hex === '#C9A84C') return '201,168,76'
  if (hex === '#8B3A52') return '139,58,82'
  if (hex === '#FAF7F2') return '250,247,242'
  return '201,168,76'
}
