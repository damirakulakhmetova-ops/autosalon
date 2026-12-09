type Props = { color: string; label: string }

/** Simple side-view car drawing tinted with the car's color. */
export function CarImage({ color, label }: Props) {
  return (
    <svg className="car-image" viewBox="0 0 200 90" role="img" aria-label={label}>
      <path
        d="M14 62 L22 44 Q26 38 34 37 L64 35 L84 20 Q90 16 98 16 L132 16 Q140 16 146 22 L162 36 L182 40 Q190 42 190 50 L190 62 Z"
        fill={color}
        stroke="rgba(0,0,0,.35)"
        strokeWidth="1.5"
      />
      <path d="M88 24 Q92 21 98 21 L116 21 L116 36 L72 36 Z" fill="#cfe3f5" />
      <path d="M122 21 L132 21 Q137 21 141 25 L152 36 L122 36 Z" fill="#cfe3f5" />
      <circle cx="52" cy="64" r="13" fill="#222" />
      <circle cx="52" cy="64" r="5" fill="#bbb" />
      <circle cx="156" cy="64" r="13" fill="#222" />
      <circle cx="156" cy="64" r="5" fill="#bbb" />
    </svg>
  )
}
