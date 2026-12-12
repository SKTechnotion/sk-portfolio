import { ArrowUpRight, Globe2, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react'
import { useState } from 'react'
import site from '../data/site.json'
import Reveal from './Reveal'
import { LinkedinIcon } from './icons'

const inputClass =
  'w-full rounded-xl border border-white/[0.08] bg-ink-950/50 px-3.5 py-3 text-[0.86rem] text-fg placeholder:text-faint transition-colors focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/15'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (field: keyof typeof form, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }))
    if (sent) setSent(false)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(
      `Portfolio enquiry${form.name ? ` — ${form.name}` : ''}`,
    )
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name || 'Website visitor'}${form.email ? `\n${form.email}` : ''}`,
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section-pad relative border-t border-white/[0.04]">
      <div className="container-x">
        <Reveal>
          <div className="surface noise relative overflow-hidden !rounded-3xl p-5 sm:p-9 md:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 -right-16 h-72 w-72 rounded-full bg-accent/20 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-cyan/10 blur-[100px]"
            />
            <div aria-hidden="true" className="dot-bg pointer-events-none absolute inset-0 opacity-20" />

            <div className="relative grid gap-10 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div className="min-w-0">
                <div className="mb-5 flex items-center gap-3">
                  <span className="mono text-[0.7rem] tracking-[0.2em] text-accent-soft">05</span>
                  <span className="h-px w-8 bg-slate-500/40" />
                  <span className="eyebrow">{site.contact.eyebrow}</span>
                </div>

                <h2 className="font-display text-[1.75rem] leading-[1.12] font-bold tracking-tight text-fg sm:text-4xl md:text-[2.85rem]">
                  Let&apos;s build something{' '}
                  <span className="text-gradient">that works.</span>
                </h2>
                <p className="mt-5 max-w-lg text-[0.96rem] leading-relaxed text-muted">
                  {site.contact.text}
                </p>

                <div className="mt-8 space-y-2.5">
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 transition-all duration-300 hover:border-accent/30 hover:bg-accent/[0.05]"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent-soft">
                      <Mail size={17} />
                    </span>
                    <div className="min-w-0">
                      <div className="mono text-[0.58rem] tracking-wider text-faint">EMAIL</div>
                      <div className="truncate text-[0.86rem] font-medium text-slate-200">
                        {site.email}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto shrink-0 text-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                    />
                  </a>

                  <a
                    href={`tel:${site.phoneHref}`}
                    className="group flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 transition-all duration-300 hover:border-accent/30 hover:bg-accent/[0.05]"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent-soft">
                      <Phone size={17} />
                    </span>
                    <div>
                      <div className="mono text-[0.58rem] tracking-wider text-faint">PHONE</div>
                      <div className="text-[0.86rem] font-medium text-slate-200">{site.phone}</div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto shrink-0 text-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                    />
                  </a>

                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 transition-all duration-300 hover:border-accent/30 hover:bg-accent/[0.05]"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-accent-soft">
                      <LinkedinIcon size={17} />
                    </span>
                    <div className="min-w-0">
                      <div className="mono text-[0.58rem] tracking-wider text-faint">LINKEDIN</div>
                      <div className="truncate text-[0.86rem] font-medium text-slate-200">
                        shilpesh-patel
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto shrink-0 text-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                    />
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.74rem] text-faint">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} className="text-accent-soft" />
                    {site.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe2 size={13} className="text-accent-soft" />
                    Remote-friendly
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="relative min-w-0">
                <div className="rounded-2xl border border-white/[0.08] bg-ink-900/60 p-5 backdrop-blur-sm sm:p-6">
                  <div className="flex items-center gap-2">
                    <Sparkles size={15} className="text-cyan" />
                    <h3 className="font-display text-[0.95rem] font-semibold text-fg">
                      Send a message
                    </h3>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="mono mb-1.5 block text-[0.6rem] tracking-wider text-faint"
                      >
                        NAME
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(event) => update('name', event.target.value)}
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mono mb-1.5 block text-[0.6rem] tracking-wider text-faint"
                      >
                        EMAIL
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(event) => update('email', event.target.value)}
                        placeholder="you@company.com"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="mono mb-1.5 block text-[0.6rem] tracking-wider text-faint"
                      >
                        MESSAGE
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={(event) => update('message', event.target.value)}
                        placeholder="Tell me about the role, product, or problem you're solving..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary mt-5 w-full">
                    <Send size={15} />
                    Send Message
                  </button>
                  <p
                    aria-live="polite"
                    className="mt-3 text-center text-[0.68rem] leading-relaxed text-faint"
                  >
                    {sent
                      ? 'Your email app should open with the message prefilled.'
                      : 'Opens your email app with the message prefilled. No data is stored.'}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] px-3 py-2.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="mono text-[0.62rem] text-emerald-300/90">
                    {site.availability}
                  </span>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
