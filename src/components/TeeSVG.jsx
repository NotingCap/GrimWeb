export function TeeSVG({ d, foilPalette, uid = '' }) {
  const [c0, c1, c2] = foilPalette || ['#F9E08A', '#C9960A', '#9A6E08']
  const gradId = `foilGrad${uid}`
  const shadowId = `teeShadow${uid}`
  const inkColor = d.ink === 'foil' ? `url(#${gradId})` : (d.inkColor || '#1B2A4A')
  const subColor = d.ink === 'foil' ? d.textColor : d.inkColor
  const isLight = d.fabric === '#FBF7EF' || d.fabric === '#ECE6DA' || d.fabric === '#F5F0E8'

  return (
    <svg viewBox="0 0 400 440" fill="none" width="100%" height="100%">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c0} />
          <stop offset="0.5" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
        <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#1B2A4A" floodOpacity="0.12" />
        </filter>
      </defs>
      <g filter={`url(#${shadowId})`}>
        <path
          d="M 110 52 L 150 30 Q 200 60 250 30 L 290 52 L 360 92 L 320 168 L 290 152 L 290 400 Q 290 412 278 412 L 122 412 Q 110 412 110 400 L 110 152 L 80 168 L 40 92 Z"
          fill={d.fabric}
          stroke="#1B2A4A"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeOpacity={isLight ? 1 : 0}
        />
        <path d="M 150 30 Q 200 78 250 30" fill="none" stroke={d.textColor} strokeOpacity="0.55" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 130 160 Q 145 240 132 360" stroke={d.textColor} strokeOpacity="0.10" strokeWidth="3" fill="none" />
        <path d="M 270 160 Q 255 240 268 360" stroke={d.textColor} strokeOpacity="0.10" strokeWidth="3" fill="none" />
      </g>
      <g transform="translate(200 230)" textAnchor="middle">
        {d.isThai ? (
          <text fontFamily="Mitr, Prompt, sans-serif" fontWeight="700" fontSize="44" letterSpacing="2" fill={inkColor}>{d.print}</text>
        ) : (
          <text fontFamily="Gill Sans, sans-serif" fontWeight="900" fontSize="48" letterSpacing="3" fill={inkColor}>{d.print}</text>
        )}
        <text y="22" fontFamily="Gill Sans, sans-serif" fontWeight="500" fontSize="9" letterSpacing="3" fill={subColor || d.textColor} opacity="0.75">{d.sub}</text>
      </g>
    </svg>
  )
}
