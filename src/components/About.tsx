import { Award, Building2, Layers, MonitorSmartphone, Rocket, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import site from '../data/site.json'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const highlightIcons: Record<string, LucideIcon> = {
  award: Award,
  layers: Layers,
  devices: MonitorSmartphone,
  building: Building2,
  sparkles: Sparkles,
  rocket: Rocket,
}

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title={
            <>
              Engineering Ideas Into{' '}
              <span className="text-gradient sm:whitespace-nowrap">Real-World Products.</span>
            </>
          }
        />

        <div className="mt-12 grid gap-10 sm:mt-14 sm:gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="min-w-0">
            <Reveal>
              <div className="surface flex items-center gap-3.5 p-4 sm:gap-4 sm:p-5">
                <div className="relative shrink-0">
                  <div className="accent-gradient rounded-2xl p-[1.5px] shadow-[0_16px_40px_-18px_rgba(99,102,241,0.9)]">
                    <img
                      src={site.profileImage}
                      alt="Shilpesh K. Patel"
                      width={64}
                      height={64}
                      className="h-16 w-16 rounded-2xl object-cover object-[center_26%]"
                    />
                  </div>
                  <span className="absolute -right-1 -bottom-1 grid h-4 w-4 place-items-center rounded-full border-2 border-ink-950 bg-emerald-400">
                    <span className="sr-only">Available for opportunities</span>
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-display text-[1.02rem] font-semibold text-fg">{site.name}</p>
                  <p className="mt-0.5 text-[0.82rem] text-muted">{site.title}</p>
                  <p className="mono mt-1 text-[0.66rem] text-faint">{site.location}</p>
                </div>
                <div className="ml-auto hidden shrink-0 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-center sm:block">
                  <div className="font-display text-base font-bold text-fg">10+</div>
                  <div className="mono text-[0.55rem] tracking-wider text-faint">YEARS</div>
                </div>
              </div>
            </Reveal>

            <div className="mt-8 space-y-5">
              {site.about.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={0.06 * index}>
                  <p className="text-[0.96rem] leading-[1.85] text-muted">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.24}>
              <div className="mt-9 flex items-start gap-3 rounded-xl border border-accent/20 bg-accent/[0.06] p-4">
                <span className="mt-0.5 h-full w-0.5 self-stretch rounded-full bg-gradient-to-b from-accent to-cyan" />
                <p className="text-[0.88rem] leading-relaxed text-slate-300">
                  I work across the complete software development lifecycle — from architecture and
                  UX to backend systems, integrations, deployment, and production support.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            {site.about.highlights.map((highlight, index) => {
              const Icon = highlightIcons[highlight.icon] ?? Sparkles
              return (
                <Reveal key={highlight.title} delay={0.05 * index}>
                  <div className="surface surface-hover group h-full p-5">
                    <div className="flex items-start justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent-soft transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent/10">
                        <Icon size={18} strokeWidth={1.7} />
                      </span>
                      <span className="mono text-[0.6rem] text-faint">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[0.98rem] font-semibold text-fg">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
                      {highlight.text}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
