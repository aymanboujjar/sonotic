// Drawn cut through a pipe; a larger `wall` means a thicker ring.
const CrossSection = ({ wall }) => {
  const outer = 46
  const inner = outer - wall * 0.55
  const hatch = `hatch-${wall}`
  const axis = { stroke: '#9CA3AF', strokeWidth: 0.6, strokeDasharray: '6 2 1 2' }
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <pattern id={hatch} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="#1E3A5F" strokeWidth="1.1" />
        </pattern>
      </defs>
      <line x1="4" y1="60" x2="116" y2="60" {...axis} />
      <line x1="60" y1="4" x2="60" y2="116" {...axis} />
      <circle cx="60" cy="60" r={outer} fill={`url(#${hatch})`} stroke="#111827" />
      <circle cx="60" cy="60" r={inner} fill="#F3F4F6" stroke="#111827" />
      <path d={`M${60 + inner} 60 H${60 + outer}`} stroke="#1E3A5F" strokeWidth="1.2" />
      <circle cx={60 + inner} cy="60" r="1.4" fill="#1E3A5F" />
      <circle cx={60 + outer} cy="60" r="1.4" fill="#1E3A5F" />
    </svg>
  )
}

export default CrossSection
