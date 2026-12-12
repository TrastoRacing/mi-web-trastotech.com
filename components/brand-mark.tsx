type BrandMarkProps = {
  className?: string
}

/** Compact borderless TrastoTech TT circuit monogram adapted to the current theme via currentColor. */
export function BrandMark({ className = 'size-4.5' }: BrandMarkProps) {
  return (
    <svg
      className={className}
      viewBox="6 10 52 49"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M16.2 16 H25.2 Q28.2 16 28.2 19 V39" />
        <path d="M16.5 23.5 H19 Q21.5 23.5 21.5 26 V43.2" />
        <path d="M47.8 16 H38.8 Q35.8 16 35.8 19 V47.5" />
        <path d="M46 23.5 H45 Q42.5 23.5 42.5 26 V45.5 Q42.5 51.5 40.2 51.8" />
      </g>
      <circle cx="28.2" cy="40.5" r="3.1" fill="currentColor" />
      <circle cx="47.2" cy="24.2" r="2.3" fill="currentColor" />
      <circle cx="12" cy="17" r="4.3" stroke="currentColor" strokeWidth="3.1" />
      <circle cx="52" cy="17" r="4.3" stroke="currentColor" strokeWidth="3.1" />
      <circle cx="21.5" cy="47.5" r="4.3" stroke="currentColor" strokeWidth="3.1" />
      <circle cx="35.8" cy="52" r="4.5" stroke="currentColor" strokeWidth="3.1" />
    </svg>
  )
}
