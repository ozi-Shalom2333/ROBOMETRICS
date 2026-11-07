import { ArrowRight, Phone } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { buttonStyles } from '@/components/ui/button-styles'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { site } from '@/data/site'

export function CtaSection() {
  return (
    <section className="relative isolate overflow-hidden bg-accent py-16 text-white sm:py-20">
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

      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-white/75 uppercase">
              Ready to get started?
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">
              Let&apos;s Build The Future Together
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Discover the possibilities of robotics and software development with RoboMetrics
              Academy.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink to="/contact" variant="light" size="lg">
                Contact Us
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <a
                href={site.contact.phoneHref}
                className={buttonStyles({ variant: 'outline-light', size: 'lg' })}
              >
                <Phone className="size-4" aria-hidden="true" />
                {site.contact.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
