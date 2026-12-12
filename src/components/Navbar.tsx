import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import site from '../data/site.json'
import { useActiveSection } from '../hooks/useActiveSection'

const sectionIds = site.nav.map((item) => item.href.replace('#', ''))

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'border-b border-white/[0.06] bg-ink-950/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-2.5 font-display text-[0.82rem] font-bold tracking-[0.16em] text-fg"
          aria-label="Shilpesh Dev — back to top"
        >
          <span className="relative grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.03]">
            <span className="accent-gradient absolute inset-[5px] rounded-[4px] opacity-80 transition-opacity group-hover:opacity-100" />
            <span className="relative font-display text-[0.7rem] font-extrabold text-white">S</span>
          </span>
          <span>
            SHILPESH<span className="text-accent-soft">.DEV</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {site.nav.map((item) => {
            const id = item.href.replace('#', '')
            const isActive = active === id
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-3.5 py-2 text-[0.83rem] font-medium transition-colors ${
                  isActive ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gradient-to-r from-accent to-cyan transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.resume} download className="btn btn-primary hidden !px-4 !py-2.5 sm:inline-flex">
            <Download size={15} />
            Download Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-fg transition-colors hover:border-white/20 hover:bg-white/[0.07] lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 4.5rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-white/[0.06] bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="container-x flex flex-col gap-1 py-5" aria-label="Mobile">
              {site.nav.map((item, index) => {
                const id = item.href.replace('#', '')
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.3 }}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-[0.95rem] font-medium transition-colors ${
                      active === id
                        ? 'bg-white/[0.05] text-fg'
                        : 'text-muted hover:bg-white/[0.03] hover:text-fg'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="mono text-[0.62rem] text-accent-soft">
                        0{index + 1}
                      </span>
                      {item.label}
                    </span>
                    <ArrowUpRight size={15} className="text-faint" />
                  </motion.a>
                )
              })}
              <a
                href={site.resume}
                download
                onClick={() => setOpen(false)}
                className="btn btn-primary mt-3 w-full"
              >
                <Download size={16} />
                Download Resume
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
