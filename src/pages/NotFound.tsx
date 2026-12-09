import { ArrowLeft, Compass } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function NotFound() {
  usePageMeta({
    title: 'Page Not Found — RoboMetrics Academy',
    description:
      'The page you are looking for may have moved. Return to the RoboMetrics Academy home page.',
  })

  return (
    <section className="relative isolate flex min-h-[65vh] items-center overflow-hidden bg-surface py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 -z-10 size-[26rem] rounded-full bg-navy-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 -z-10 size-[24rem] rounded-full bg-accent/10 blur-3xl"
      />

      <Container className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-white px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-accent uppercase shadow-sm">
          <Compass className="size-3.5" aria-hidden="true" />
          Error 404
        </span>

        <h1 className="mt-6 font-display text-4xl font-extrabold tracking-[-0.035em] text-navy-600 sm:text-5xl">
          Page Not <span className="text-accent">Found</span>
        </h1>
        <span aria-hidden="true" className="mt-5 block h-1 w-14 rounded-full bg-accent" />
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
          The page you are looking for may have moved or no longer exists. Return to the academy home
          page to continue exploring.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink to="/" variant="navy" size="lg">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Home
          </ButtonLink>
          <ButtonLink to="/programs" variant="outline" size="lg">
            Explore Solutions
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
