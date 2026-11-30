/* Smooth Floral & Celestial Transition Divider — blooms on scroll */
export default function MoonDivider({ color = '#C9A84C', opacity = 0.72 }) {
  const s = `rgba(${hexToRgb(color)},${opacity})`
  const petalFill = color === '#FAF7F2' ? 'rgba(250,229,235,0.85)' : '#F5D0D8'
  const petalAlt  = color === '#FAF7F2' ? 'rgba(242,196,206,0.85)' : '#F2BAC8'

  return (
    <div className="bloom-on-scroll" style={{ textAlign: 'center', margin: '2.4rem auto 0.6rem', lineHeight: 0 }}>
      <svg viewBox="0 0 420 44" fill="none" width="100%" style={{ maxWidth: 420, margin: '0 auto' }} aria-hidden="true">
        {/* Flowing floral branches left & right */}
        <path d="M12 22 Q78 14 148 22" stroke={s} strokeWidth="0.95" fill="none" />
        <path d="M408 22 Q342 14 272 22" stroke={s} strokeWidth="0.95" fill="none" />

        {/* Sage leaves */}
        <ellipse cx="132" cy="25" rx="6.5" ry="2.5" fill="#9BAD9A" opacity="0.55" transform="rotate(-18 132 25)" />
        <ellipse cx="288" cy="25" rx="6.5" ry="2.5" fill="#9BAD9A" opacity="0.55" transform="rotate(18 288 25)" />

        {/* Left & Right blooming cherry blossoms */}
        <g className="bloom-flower" transform="translate(152, 22)">
          {[0, 72, 144, 216, 288].map((deg, idx) => (
            <ellipse key={idx} cx="0" cy="-5" rx="3.2" ry="5" fill={idx % 2 === 0 ? petalFill : petalAlt} transform={`rotate(${deg})`} />
          ))}
          <circle cx="0" cy="0" r="2.1" fill={s} />
        </g>

        <g className="bloom-flower" transform="translate(268, 22)" style={{ transitionDelay: '0.12s' }}>
          {[0, 72, 144, 216, 288].map((deg, idx) => (
            <ellipse key={idx} cx="0" cy="-5" rx="3.2" ry="5" fill={idx % 2 === 0 ? petalFill : petalAlt} transform={`rotate(${deg})`} />
          ))}
          <circle cx="0" cy="0" r="2.1" fill={s} />
        </g>

        {/* Center crescent moons & diamond star */}
        <path d="M180 22 Q190 12 200 22 Q195 16 188 16 Q181 16 180 22 Z" fill={s} />
        <path d="M210 13 L213.8 22 L210 31 L206.2 22 Z" fill={s} opacity="0.9" />
        <path d="M240 22 Q230 12 220 22 Q225 16 232 16 Q239 16 240 22 Z" fill={s} />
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
