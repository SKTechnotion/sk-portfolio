import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Download,
  MapPin,
  Sparkles,
} from 'lucide-react'
import site from '../data/site.json'
import TechIcon from './TechIcon'

const techSlugs: Record<string, string> = {
  Angular: 'angular',
  Ionic: 'ionic',
  React: 'react',
  'React Native': 'react',
  'Node.js': 'nodedotjs',
  'ASP.NET Core': 'dotnet',
  TypeScript: 'typescript',
}

function FloatingBadge({
  name,
  className,
  delay,
}: {
  name: string
  className: string
  delay: number
}) {
  return (
    <motion.div
      className={`absolute z-20 hidden items-center gap-2 rounded-xl border border-white/10 bg-ink-800/85 px-3 py-2 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md sm:flex ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1, y: [0, -9, 0] }}
      transition={{
        opacity: { duration: 0.6, delay: 0.5 + delay },
        scale: { duration: 0.6, delay: 0.5 + delay },
        y: { duration: 6 + delay, repeat: Infinity, ease: 'easeInOut', delay },
      }}
    >
      <TechIcon slug={techSlugs[name]} name={name} size={16} />
      <span className="mono text-[0.66rem] text-slate-300">{name}</span>
    </motion.div>
  )
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[32rem] min-w-0">
      <div className="absolute top-1/2 left-1/2 -z-10 h-[16rem] w-[16rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[110px] sm:h-[22rem] sm:w-[22rem] lg:h-[24rem] lg:w-[24rem]" />
      <div className="absolute top-1/2 left-1/2 -z-10 h-[12rem] w-[12rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/10 blur-[90px] sm:h-[16rem] sm:w-[16rem] lg:h-[18rem] lg:w-[18rem]" />

      <motion.div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 h-[18rem] w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.08] sm:h-[24rem] sm:w-[24rem] lg:h-[27rem] lg:w-[27rem]"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <span className="absolute top-1/2 -right-[3px] h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-cyan/70" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <div className="surface overflow-hidden !rounded-2xl shadow-[0_40px_120px_-50px_rgba(0,0,0,0.95)]">
          <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.015] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
            <span className="mono ml-2 text-[0.65rem] text-faint">engineer.ts</span>
            <span className="mono ml-auto rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[0.58rem] tracking-wider text-slate-400">
              TYPESCRIPT
            </span>
          </div>

          <div className="overflow-x-auto px-4 py-5 sm:px-5">
            <pre className="mono text-[0.68rem] leading-[1.85] text-slate-300 sm:text-[0.76rem]">
              <code>
                <span className="text-violet-300">const</span>{' '}
                <span className="text-sky-300">engineer</span>{' '}
                <span className="text-slate-500">=</span> <span className="text-slate-400">{'{'}</span>
                {'\n'}  <span className="text-slate-300">name</span>
                <span className="text-slate-500">:</span>{' '}
                <span className="text-emerald-300">&apos;Shilpesh Patel&apos;</span>
                <span className="text-slate-500">,</span>
                {'\n'}  <span className="text-slate-300">role</span>
                <span className="text-slate-500">:</span>{' '}
                <span className="text-emerald-300">&apos;Senior Full Stack&apos;</span>
                <span className="text-slate-500">,</span>
                {'\n'}  <span className="text-slate-300">years</span>
                <span className="text-slate-500">:</span> <span className="text-amber-300">10</span>
                <span className="text-slate-500">,</span>
                {'\n'}  <span className="text-slate-300">stack</span>
                <span className="text-slate-500">:</span> <span className="text-slate-400">[</span>
                <span className="text-emerald-300">&apos;Angular&apos;</span>
                <span className="text-slate-500">,</span>{' '}
                <span className="text-emerald-300">&apos;React&apos;</span>
                <span className="text-slate-500">,</span>{' '}
                <span className="text-emerald-300">&apos;Node&apos;</span>
                <span className="text-slate-400">]</span>
                <span className="text-slate-500">,</span>
                {'\n'}  <span className="text-slate-300">focus</span>
                <span className="text-slate-500">:</span>{' '}
                <span className="text-emerald-300">&apos;web · mobile · AI&apos;</span>
                <span className="text-slate-500">,</span>
                {'\n'}  <span className="text-slate-300">status</span>
                <span className="text-slate-500">:</span>{' '}
                <span className="text-emerald-300">&apos;available&apos;</span>
                <span className="text-slate-500">,</span>
                {'\n'}<span className="text-slate-400">{'}'}</span>
                <span className="text-slate-500">;</span>
                {'\n\n'}<span className="text-slate-500">{'// ship → learn → iterate'}</span>
              </code>
            </pre>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] bg-white/[0.015] px-4 py-3">
            <span className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <span className="mono text-[0.62rem] text-slate-400">
                available for opportunities
              </span>
            </span>
            <span className="mono text-[0.62rem] text-faint">v10+</span>
          </div>
        </div>

        <FloatingBadge name="Angular" className="-top-6 -left-3 sm:-left-6 lg:-left-12" delay={0.2} />
        <FloatingBadge name="TypeScript" className="-top-7 right-2 sm:-right-4 lg:-right-10" delay={0.9} />
        <FloatingBadge name="React" className="top-[38%] -right-3 sm:-right-6 lg:-right-16" delay={1.4} />
        <FloatingBadge name="Node.js" className="top-[42%] -left-3 sm:-left-6 lg:-left-16" delay={0.6} />
        <FloatingBadge name="Ionic" className="-bottom-6 left-4 sm:left-6 lg:left-8" delay={1.1} />
        <FloatingBadge name="ASP.NET Core" className="-right-3 -bottom-7 sm:-right-4 lg:-right-8" delay={0.4} />
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20 md:pt-40 md:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black 30%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 20%, black 30%, transparent 75%)',
        }}
      >
        <div className="grid-bg absolute inset-0 opacity-70" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(99,102,241,0.35), rgba(6,182,212,0.12), transparent)',
        }}
      />

      <div className="container-x grid items-center gap-12 sm:gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="min-w-0">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="mono text-[0.66rem] tracking-wide text-emerald-300/90">
              Available for Senior Engineering Opportunities
            </span>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex items-center gap-3.5"
          >
            <div className="accent-gradient rounded-full p-[1.5px]">
              <img
                src={site.profileImage}
                alt="Shilpesh K. Patel"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover object-[center_26%]"
              />
            </div>
            <div>
              <p className="eyebrow">{site.hero.eyebrow}</p>
              <p className="mt-1 text-[0.75rem] text-faint">
                {site.title} · {site.experience}
              </p>
            </div>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-[2.15rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-fg sm:text-[3.1rem] md:text-[3.4rem] lg:text-[3.6rem] xl:text-[4rem]"
          >
            Building Digital Products That{' '}
            <span className="text-gradient">Make Ideas Work.</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-muted"
          >
            {site.hero.subheading}
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap gap-2"
          >
            {site.hero.technologies.map((tech) => (
              <span key={tech} className="chip">
                <TechIcon slug={techSlugs[tech]} name={tech} size={13} />
                {tech}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" className="btn btn-primary">
              View My Work
              <ArrowRight size={16} />
            </a>
            <a href={site.resume} download className="btn btn-ghost">
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-muted transition-colors hover:text-fg"
            >
              Let&apos;s Talk
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            <div className="grid max-w-lg grid-cols-3 divide-x divide-white/[0.07] border-t border-white/[0.07] pt-6">
              {site.hero.stats.map((stat) => (
                <div key={stat.label} className="px-2.5 first:pl-0 last:pr-0 sm:px-4">
                  <div className="font-display text-lg font-bold tracking-tight text-fg sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[0.66rem] leading-snug text-faint sm:text-[0.72rem]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.74rem] text-faint">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-accent-soft" />
                {site.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} className="text-accent-soft" />
                {site.experience} of Development
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={13} className="text-accent-soft" />
                Open to remote &amp; international teams
              </span>
            </div>
          </motion.div>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}
