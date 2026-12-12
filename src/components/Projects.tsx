import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  AudioLines,
  Boxes,
  Calculator,
  Check,
  CreditCard,
  Layers,
  Radio,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import projects from '../data/projects.json'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const projectIcons: Record<string, LucideIcon> = {
  boxes: Boxes,
  calculator: Calculator,
  smartphone: Smartphone,
  audio: AudioLines,
  card: CreditCard,
  radio: Radio,
  shield: ShieldCheck,
}

const categories = ['All', ...Array.from(new Set(projects.map((project) => project.category)))]

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  )

  return (
    <section id="projects" className="section-pad relative border-t border-white/[0.04]">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="04"
            eyebrow="Projects"
            title={
              <>
                Selected Work &amp; <span className="text-gradient">Product Experience.</span>
              </>
            }
            description="A look at the kinds of systems I build — enterprise platforms, cross-platform apps, payments, real-time infrastructure, and AI-powered experiences."
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={isActive}
                className={`rounded-full border px-3.5 py-2 text-[0.72rem] font-medium whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? 'border-accent/40 bg-accent/15 text-fg'
                    : 'border-white/[0.08] bg-white/[0.02] text-muted hover:border-white/20 hover:text-fg'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const Icon = projectIcons[project.icon] ?? Layers
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="surface surface-hover group relative flex h-full min-w-0 flex-col overflow-hidden p-5 sm:p-6"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-accent/15 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {project.image ? (
                    <div className="relative -mx-1 mb-5 overflow-hidden rounded-xl border border-white/[0.06] bg-ink-950/60">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent" />
                    </div>
                  ) : null}

                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent-soft transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent/10">
                      <Icon size={18} strokeWidth={1.7} />
                    </span>
                    <div className="flex items-center gap-2">
                      {project.featured ? (
                        <span className="mono rounded-full border border-cyan/20 bg-cyan/[0.07] px-2 py-0.5 text-[0.55rem] tracking-wider text-cyan/90">
                          FEATURED
                        </span>
                      ) : null}
                      <span className="mono text-[0.6rem] text-faint">{project.category}</span>
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-[1.02rem] font-semibold text-fg transition-colors group-hover:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-[0.8rem] font-medium text-accent-soft/80">
                    {project.tagline}
                  </p>
                  <p className="mt-3 text-[0.82rem] leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2">
                        <Check
                          size={12}
                          strokeWidth={2.4}
                          className="mt-1 shrink-0 text-cyan/70"
                        />
                        <span className="text-[0.76rem] leading-relaxed text-slate-400">
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="mono rounded-md border border-white/[0.07] bg-white/[0.025] px-1.5 py-0.5 text-[0.58rem] text-faint"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.live || project.admin || project.playStore ? (
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                      {project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="mono inline-flex items-center gap-1 text-[0.66rem] text-accent-soft transition-colors hover:text-fg"
                        >
                          View live project
                        </a>
                      ) : null}
                      {'admin' in project && project.admin ? (
                        <a
                          href={project.admin}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="mono inline-flex items-center gap-1 text-[0.66rem] text-emerald-400 transition-colors hover:text-fg"
                        >
                          Admin portal
                        </a>
                      ) : null}
                      {project.playStore ? (
                        <a
                          href={project.playStore}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="mono inline-flex items-center gap-1 text-[0.66rem] text-cyan-500 transition-colors hover:text-fg"
                        >
                          Get on Play Store
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.015] p-5 sm:flex-row sm:items-center sm:px-6">
            <p className="max-w-xl text-[0.8rem] leading-relaxed text-faint">
              Representative production work. Client-sensitive names, screens, and metrics are
              intentionally omitted — happy to walk through architecture and decisions in a
              conversation.
            </p>
            <a href="#contact" className="btn btn-ghost shrink-0">
              Start a conversation
              <ArrowRight size={15} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
