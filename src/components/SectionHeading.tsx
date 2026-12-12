import type { ReactNode } from 'react'
import Reveal from './Reveal'

type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
        <div
          className={`mb-5 flex items-center gap-3 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="mono text-[0.7rem] tracking-[0.2em] text-accent-soft">{index}</span>
          <span className="h-px w-8 bg-slate-500/40" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h2 className="font-display text-[1.75rem] leading-[1.12] font-bold tracking-tight text-fg sm:text-4xl md:text-[2.85rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-muted md:text-base">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  )
}
