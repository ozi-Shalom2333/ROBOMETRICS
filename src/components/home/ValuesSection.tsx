import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { values } from '@/data/home'

export function ValuesSection() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-20 text-white sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-24 -z-10 size-[32rem] rounded-full bg-navy-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-40 -z-10 size-[30rem] rounded-full bg-accent/10 blur-3xl"
      />

      <Container>
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Why RoboMetrics?"
            title={
              <>
                Learning That <span className="text-accent">Makes A Difference</span>
              </>
            }
            description="A learning experience grounded in curiosity, practice and collaboration — built to help every student grow with confidence."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon

            return (
              <Reveal key={value.title} delay={index * 0.1} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-panel border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.07]">
                  <span
                    aria-hidden="true"
                    className="absolute top-5 right-6 font-display text-5xl font-extrabold text-white/[0.05] tabular-nums"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20 transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>

                  <h3 className="mt-6 text-xl font-bold tracking-[-0.01em] text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{value.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
