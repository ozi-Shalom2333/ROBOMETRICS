import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { Media } from '@/components/ui/Media'

type PageHeroProps = {
  eyebrow: string
  title: string
  highlight: string
  titleEnd?: string
  description: string
  breadcrumb: string
  image: string
  imageAlt?: string
  actions?: ReactNode
}

/**
 * Shared subpage hero echoing the Home HeroCarousel atmosphere:
 * full-bleed photography, directional navy scrim, grid overlay, breadcrumb and display type.
 */
export function PageHero({
  eyebrow,
  title,
  highlight,
  titleEnd,
  description,
  breadcrumb,
  image,
  imageAlt = '',
  actions,
}: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[360px] items-center overflow-hidden bg-navy-950 text-white sm:min-h-[410px] lg:min-h-[450px]">
      <Media
        src={image}
        alt={imageAlt}
        priority
        wrapperClassName="absolute inset-0"
        className="h-full w-full object-cover"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(95deg,rgba(10,20,48,0.96)_0%,rgba(10,20,48,0.86)_48%,rgba(10,20,48,0.45)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-navy-950/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />

      <Container className="relative z-10 py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs font-medium text-white/65 sm:text-sm">
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <span aria-hidden="true" className="px-2 text-white/35">
            /
          </span>
          <span aria-current="page" className="font-semibold text-white">
            {breadcrumb}
          </span>
        </nav>

        <p className="inline-flex items-center gap-2.5 rounded-pill border border-white/15 bg-white/[0.08] px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-white/85 uppercase backdrop-blur-sm sm:text-[11px]">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          {eyebrow}
        </p>

        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.25rem,5vw,4.1rem)] leading-[1.06] font-extrabold tracking-[-0.04em] text-white">
          {title} <span className="text-accent">{highlight}</span>
          {titleEnd ? ` ${titleEnd}` : null}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
          {description}
        </p>

        {actions ? <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div> : null}
      </Container>
    </section>
  )
}
