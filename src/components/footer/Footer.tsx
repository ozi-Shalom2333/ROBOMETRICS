import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { site } from '@/data/site'

const currentYear = new Date().getFullYear()

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Careers', to: '/careers' },
  { label: 'Our Solutions', to: '/programs' },
  { label: 'Store', to: '/store' },
]

const exploreLinks = [
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Events', to: '/events' },
  { label: 'Contact Us', to: '/contact' },
]

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-footer text-footer-text">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 -z-10 size-[32rem] rounded-full bg-navy-600/20 blur-3xl"
      />

      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.35fr] lg:gap-10">
          <div>
            <Logo tone="dark" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-footer-text/80">
              {site.tagline} We help young minds explore, build and solve real problems through
              practical learning.
            </p>
            <Link
              to="/contact"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-white"
            >
              Start a conversation
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <nav aria-label="Quick links">
            <h2 className="text-xs font-bold tracking-[0.18em] text-accent uppercase">Quick Links</h2>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-footer-text/80 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore">
            <h2 className="text-xs font-bold tracking-[0.18em] text-accent uppercase">Explore</h2>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-footer-text/80 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-accent uppercase">Get In Touch</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex items-start gap-3 text-footer-text/80 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="break-all">{site.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="flex items-start gap-3 text-footer-text/80 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                {site.contact.location}
              </li>
              <li className="flex items-start gap-3 text-footer-text/70">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                {site.contact.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-footer-text/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} RoboMetrics Academy. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <p>Robotics &amp; Coding Education · Lagos, Nigeria</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex items-center gap-1.5 font-semibold text-footer-text/80 transition-colors hover:text-accent"
            >
              Back to top
              <ArrowUp
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
