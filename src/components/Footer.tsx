import { ArrowUp, ArrowUpRight, Mail, Phone } from 'lucide-react'
import site from '../data/site.json'
import { LinkedinIcon } from './icons'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-12 md:py-14">
      <div className="container-x">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10">
          <div className="sm:col-span-2 md:col-span-1">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-[0.82rem] font-bold tracking-[0.16em] text-fg"
            >
              <span className="relative grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.03]">
                <span className="accent-gradient absolute inset-[5px] rounded-[4px] opacity-80" />
                <span className="relative font-display text-[0.7rem] font-extrabold text-white">
                  S
                </span>
              </span>
              SHILPESH<span className="text-accent-soft">.DEV</span>
            </a>
            <p className="mt-4 max-w-xs text-[0.82rem] leading-relaxed text-muted">
              {site.footer.tagline}
            </p>
            <p className="mono mt-4 text-[0.64rem] text-faint">
              {site.title} · {site.experience}
            </p>
          </div>

          <div>
            <h3 className="mono text-[0.62rem] tracking-[0.18em] text-faint">NAVIGATION</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[0.82rem] text-muted transition-colors hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mono text-[0.62rem] tracking-[0.18em] text-faint">CONNECT</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 text-[0.82rem] text-muted transition-colors hover:text-fg"
                >
                  <Mail size={14} className="text-accent-soft" />
                  Email
                  <ArrowUpRight
                    size={12}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                  {/* <span className="text-[0.55rem] text-faint mx-2">|</span>
                  <span className="text-[0.55rem] text-faint">{site.email}</span> */}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="group inline-flex items-center gap-2 text-[0.82rem] text-muted transition-colors hover:text-fg"
                >
                  <Phone size={14} className="text-accent-soft" />
                  Phone
                  <ArrowUpRight
                    size={12}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 text-[0.82rem] text-muted transition-colors hover:text-fg"
                >
                  <LinkedinIcon size={14} className="text-accent-soft" />
                  LinkedIn
                  <ArrowUpRight
                    size={12}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
              <li>
                <a
                  href={site.resume}
                  download
                  className="group inline-flex items-center gap-2 text-[0.82rem] text-muted transition-colors hover:text-fg"
                >
                  Resume
                  <ArrowUpRight
                    size={12}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
          <p className="text-[0.7rem] text-faint">
            © {year} {site.footer.copyright}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <p className="mono text-[0.62rem] text-faint">
              Built with React, TypeScript &amp; Tailwind CSS
            </p>
            <a
              href="#home"
              className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-muted transition-all hover:-translate-y-0.5 hover:border-accent/30 hover:text-fg"
              aria-label="Back to top"
            >
              <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
