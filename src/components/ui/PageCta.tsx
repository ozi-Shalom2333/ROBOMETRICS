import { ArrowRight, Phone } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { buttonStyles } from '@/components/ui/button-styles'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

type PageCtaProps = {
  eyebrow?: string
  title: string
  description: string
  primaryLabel?: string
  primaryTo?: string
  primaryHref?: string
  showPhone?: boolean
  tone?: 'navy' | 'accent'
}

/**
 * Shared closing call-to-action band for subpages, visually aligned with the
 * Home page's CtaSection and dark navy showcase panels.
 */
export function PageCta({
  eyebrow = 'RoboMetrics Academy',
  title,
  description,
  primaryLabel = 'Contact Us',
  primaryTo = '/contact',
  primaryHref,
  showPhone = true,
  tone = 'navy',
}: PageCtaProps) {
  const isAccent = tone === 'accent'

  return (
    <section
      className={cn(
        'relative isolate overflow-hidden py-16 text-white sm:py-20',
        isAccent ? 'bg-accent' : 'bg-navy-900',
      )}
    >
      {isAccent ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-24 -z-10 size-[28rem] rounded-full border-[48px] border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-20 -z-10 size-[26rem] rounded-full border-[40px] border-navy-950/10"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-36 right-0 -z-10 size-[30rem] rounded-full bg-accent/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-20 -z-10 size-[26rem] rounded-full bg-navy-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
          />
        </>
      )}

      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p
              className={cn(
                'text-xs font-bold tracking-[0.18em] uppercase',
                isAccent ? 'text-white/80' : 'text-accent',
              )}
            >
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.6rem]">
              {title}
            </h2>
            <p
              className={cn(
                'mx-auto mt-4 max-w-xl text-base leading-relaxed sm:text-lg',
                isAccent ? 'text-white/85' : 'text-white/75',
              )}
            >
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {primaryHref ? (
                <a
                  href={primaryHref}
                  className={buttonStyles({
                    variant: isAccent ? 'light' : 'primary',
                    size: 'lg',
                  })}
                >
                  {primaryLabel}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              ) : (
                <ButtonLink
                  to={primaryTo}
                  variant={isAccent ? 'light' : 'primary'}
                  size="lg"
                >
                  {primaryLabel}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              )}

              {showPhone ? (
                <a
                  href={site.contact.phoneHref}
                  className={buttonStyles({ variant: 'outline-light', size: 'lg' })}
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {site.contact.phone}
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
