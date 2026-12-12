import { CalendarDays, Check, MapPin } from 'lucide-react'
import experience from '../data/experience.json'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative border-t border-white/[0.04]">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Professional Experience"
          title={
            <>
              A Decade of <span className="text-gradient">Shipping Software.</span>
            </>
          }
          description="From ERP and accounting systems to modern cross-platform products and AI-powered experiences — a track record of building software that businesses rely on."
        />

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-accent/60 via-white/[0.09] to-transparent"
          />

          {experience.map((job, index) => (
            <Reveal key={`${job.company}-${job.role}`} delay={index * 0.05}>
              <article className="relative pb-8 pl-10 sm:pb-10 sm:pl-12 md:pl-16">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 left-0 grid h-8 w-8 place-items-center rounded-full border ${
                    index === 0
                      ? 'border-accent/40 bg-accent/10'
                      : 'border-white/10 bg-ink-900'
                  }`}
                >
                  {index === 0 ? (
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-soft" />
                    </span>
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                  )}
                </span>

                <div className="surface surface-hover p-4 sm:p-6 md:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-[1.05rem] font-semibold text-fg md:text-lg">
                          {job.role}
                        </h3>
                        {index === 0 ? (
                          <span className="mono rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2 py-0.5 text-[0.56rem] tracking-wider text-emerald-300">
                            CURRENT
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-[0.88rem] font-medium text-accent-soft">
                        {job.company}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.72rem] text-faint">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={12} />
                          {job.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={12} />
                          {job.location}
                        </span>
                      </div>
                    </div>
                    <span className="mono text-[0.6rem] text-faint">
                      0{experience.length - index}
                    </span>
                  </div>

                  <p className="mt-4 text-[0.88rem] leading-relaxed text-muted">{job.summary}</p>

                  {job.responsibilities.length > 0 ? (
                    <ul className="mt-5 grid gap-2 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <Check
                            size={13}
                            strokeWidth={2.4}
                            className="mt-1 shrink-0 text-accent-soft/80"
                          />
                          <span className="text-[0.82rem] leading-relaxed text-slate-400">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {job.stack.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {job.stack.map((tech) => (
                        <span
                          key={tech}
                          className="mono rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1 text-[0.62rem] text-faint"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
