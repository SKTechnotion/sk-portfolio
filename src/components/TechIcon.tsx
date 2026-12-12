import { useState } from 'react'

type TechIconProps = {
  slug?: string
  name: string
  size?: number
  className?: string
}

function initials(name: string) {
  return name
    .replace(/[^a-zA-Z0-9 .#]/g, '')
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

export default function TechIcon({ slug, name, size = 18, className }: TechIconProps) {
  const [failed, setFailed] = useState(false)

  if (!slug || failed) {
    return (
      <span
        aria-hidden="true"
        className={`inline-grid place-items-center rounded-md border border-white/10 bg-white/[0.04] font-mono text-[0.55rem] font-semibold text-slate-300 ${className ?? ''}`}
        style={{ width: size, height: size }}
      >
        {initials(name)}
      </span>
    )
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/CBD5E1`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      loading="eager"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      style={{ width: size, height: size }}
    />
  )
}
