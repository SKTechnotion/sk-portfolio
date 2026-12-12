import { AnimatePresence, motion } from 'framer-motion'
import { Cloud, Code2, Cpu, Database, Server, Smartphone, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'
import skillsData from '../data/skills.json'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import TechIcon from './TechIcon'

const groupIcons: Record<string, LucideIcon> = {
  code: Code2,
  server: Server,
  database: Database,
  smartphone: Smartphone,
  cloud: Cloud,
  cpu: Cpu,
}

export default function Skills() {
  const [activeId, setActiveId] = useState(skillsData.groups[0].id)
  const activeGroup =
    skillsData.groups.find((group) => group.id === activeId) ?? skillsData.groups[0]
  const ActiveIcon = groupIcons[activeGroup.icon] ?? Code2

  return (
    <section id="skills" className="section-pad relative border-t border-white/[0.04]">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title={
            <>
              A Stack Built for <span className="text-gradient">Production.</span>
            </>
          }
          description="Technologies I use to design, build, integrate, and ship complete products — from interfaces and APIs to databases and cloud deployments."
        />

        <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-[18rem_1fr]">
          <Reveal className="min-w-0">
            <div className="surface no-scrollbar flex gap-1.5 overflow-x-auto p-2 sm:grid sm:grid-cols-2 sm:overflow-visible md:grid-cols-3 lg:sticky lg:top-24 lg:flex lg:flex-col">
              {skillsData.groups.map((group) => {
                const Icon = groupIcons[group.icon] ?? Code2
                const isActive = group.id === activeGroup.id
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveId(group.id)}
                    aria-pressed={isActive}
                    className={`group relative flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[0.82rem] font-medium transition-all duration-300 sm:shrink lg:w-full ${
                      isActive
                        ? 'bg-accent/10 text-fg'
                        : 'text-muted hover:bg-white/[0.04] hover:text-fg'
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors ${
                        isActive
                          ? 'border-accent/30 bg-accent/15 text-accent-soft'
                          : 'border-white/[0.07] bg-white/[0.02] text-faint group-hover:text-slate-300'
                      }`}
                    >
                      <Icon size={15} strokeWidth={1.8} />
                    </span>
                    <span className="flex-1 whitespace-nowrap sm:whitespace-normal sm:leading-snug">
                      {group.label}
                    </span>
                    <span
                      className={`mono hidden text-[0.6rem] lg:inline ${
                        isActive ? 'text-accent-soft' : 'text-faint'
                      }`}
                    >
                      {String(group.skills.length).padStart(2, '0')}
                    </span>
                    {isActive ? (
                      <span className="absolute inset-y-2 left-0 hidden w-0.5 rounded-full bg-gradient-to-b from-accent to-cyan lg:block" />
                    ) : null}
                  </button>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <div className="surface p-5 sm:p-6 md:p-8 lg:min-h-[25rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGroup.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent-soft">
                      <ActiveIcon size={20} strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-semibold text-fg">
                        {activeGroup.label}
                      </h3>
                      <p className="text-[0.8rem] text-muted">{activeGroup.blurb}</p>
                    </div>
                    <span className="mono ml-auto shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[0.62rem] text-faint">
                      {activeGroup.skills.length} tools
                    </span>
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 md:grid-cols-3">
                    {activeGroup.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 transition-all duration-300 hover:border-accent/30 hover:bg-accent/[0.06] sm:py-3"
                      >
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white/[0.04]">
                          <TechIcon slug={skill.slug} name={skill.name} size={15} />
                        </span>
                        <span className="text-[0.8rem] leading-snug font-medium text-slate-300 transition-colors group-hover:text-fg">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="mono mt-7 border-t border-white/[0.06] pt-4 text-[0.62rem] leading-relaxed text-faint">
                    Tools used in real production work — no arbitrary proficiency scores.
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="surface mt-6 p-6 md:p-7">
            <div className="flex items-center gap-2.5">
              <Sparkles size={16} className="text-cyan" />
              <h3 className="font-display text-[0.98rem] font-semibold text-fg">Additional Expertise</h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {skillsData.expertise.map((item) => (
                <span key={item} className="chip">
                  <span className="h-1 w-1 rounded-full bg-cyan/70" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
