// Simple drawn product art so the shop looks finished before real photos exist.
const Heart = ({ x, y, s = 1, fill }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 10 C-22 -4 -14 -22 0 -10 C14 -22 22 -4 0 10Z"
    fill={fill}
  />
)

export default function ProductArt({ type, color, accent, size = '100%', label }) {
  const stroke = 'rgba(14,77,74,0.18)'
  let shape = null

  switch (type) {
    case 'beanie':
      shape = (
        <>
          <path d="M40 128 C40 70 68 44 100 44 C132 44 160 70 160 128 Z" fill={color} />
          {[70, 88, 106, 124, 142].map((x) => (
            <path key={x} d={`M${x} 50 L${x} 124`} stroke={stroke} strokeWidth="3" />
          ))}
          <rect x="32" y="118" width="136" height="38" rx="12" fill={accent} />
          <circle cx="100" cy="38" r="17" fill={accent} />
        </>
      )
      break
    case 'bucket':
      shape = (
        <>
          <path d="M56 122 L64 62 Q100 46 136 62 L144 122 Z" fill={color} />
          <path d="M58 108 Q100 118 142 108 L143 120 Q100 130 57 120 Z" fill={accent} />
          <ellipse cx="100" cy="128" rx="84" ry="22" fill={color} stroke={stroke} strokeWidth="3" />
          <ellipse cx="100" cy="124" rx="46" ry="9" fill="rgba(0,0,0,0.08)" />
        </>
      )
      break
    case 'cap':
      shape = (
        <>
          <path d="M44 128 C44 76 76 54 106 54 C136 54 158 82 158 128 Z" fill={color} />
          <path d="M106 54 L106 128" stroke={stroke} strokeWidth="3" />
          <path d="M40 128 C24 128 14 140 12 154 C60 150 130 146 160 134 L158 128 Z" fill={accent} />
          <circle cx="106" cy="52" r="7" fill={accent} />
          <Heart x={76} y={102} s={0.8} fill={accent} />
        </>
      )
      break
    case 'tote':
      shape = (
        <>
          <path d="M76 76 C76 30 124 30 124 76" fill="none" stroke={accent} strokeWidth="9" strokeLinecap="round" />
          <rect x="46" y="72" width="108" height="104" rx="8" fill={color} stroke={stroke} strokeWidth="3" />
          <Heart x={100} y={122} s={1.5} fill={accent} />
        </>
      )
      break
    case 'mug':
      shape = (
        <>
          <path d="M132 82 C176 76 176 134 132 130" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" />
          <rect x="50" y="58" width="86" height="104" rx="12" fill={color} stroke={stroke} strokeWidth="3" />
          <ellipse cx="93" cy="62" rx="43" ry="7" fill="rgba(0,0,0,0.12)" />
          <Heart x={93} y={112} s={1.3} fill={accent} />
        </>
      )
      break
    case 'tee':
      shape = (
        <>
          <path d="M68 40 L100 54 L132 40 L174 72 L152 98 L140 88 L140 168 L60 168 L60 88 L48 98 L26 72 Z" fill={color} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M82 42 Q100 66 118 42" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" />
          <Heart x={100} y={114} s={1.4} fill={accent} />
        </>
      )
      break
    case 'bottle':
      shape = (
        <>
          <rect x="84" y="24" width="32" height="20" rx="5" fill={accent} stroke={stroke} strokeWidth="3" />
          <path d="M88 44 L112 44 L112 58 Q134 68 134 92 L134 164 Q134 176 122 176 L78 176 Q66 176 66 164 L66 92 Q66 68 88 58 Z" fill={color} stroke={stroke} strokeWidth="3" />
          <Heart x={100} y={118} s={1.2} fill={accent} />
        </>
      )
      break
    default:
      shape = <circle cx="100" cy="100" r="50" fill={color} />
  }

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {shape}
    </svg>
  )
}
