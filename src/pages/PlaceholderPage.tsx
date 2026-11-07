import { ArrowLeft } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { usePageMeta } from '@/hooks/usePageMeta'

type PlaceholderPageProps = {
  title: string
  description: string
}

/**
 * Temporary scaffold for routes whose full page is delivered in a later phase.
 * It keeps every navigation link functional while the Home page is reviewed.
 */
export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  usePageMeta({
    title: `${title} — RoboMetrics Academy`,
    description,
  })

  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-24 text-white sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 -z-10 size-[30rem] rounded-full bg-accent/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 -z-10 size-[26rem] rounded-full bg-navy-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />

      <Container>
        <span className="inline-flex items-center gap-2 rounded-pill border border-white/15 bg-white/[0.06] px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-white/75 uppercase backdrop-blur-sm">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          Page in development
        </span>

        <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <span aria-hidden="true" className="mt-6 block h-1 w-14 rounded-full bg-accent" />
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
          {description}
        </p>

        <p className="mt-8 max-w-xl rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm leading-relaxed text-white/60">
          The global layouts and Home page are ready for review. This route will be rebuilt with the
          same design system in the next phase.
        </p>

        <ButtonLink to="/" variant="light" className="mt-8">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Home
        </ButtonLink>
      </Container>
    </section>
  )
}
