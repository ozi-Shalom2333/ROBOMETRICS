import { CheckCircle2, MapPin, Trophy } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

const recognitionPoints = [
  'Lagos State Education District V',
  'Hands-on robotics education',
  'Practical learning & exposure',
  'A commitment to every learner',
]

export function AwardsSection() {
  return (
    <section id="awards" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-panel bg-navy-900 p-8 text-white shadow-lift sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 -right-20 -z-10 size-[26rem] rounded-full bg-accent/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 -left-24 -z-10 size-[24rem] rounded-full bg-navy-500/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
            />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <span className="relative grid size-24 place-items-center rounded-3xl bg-accent text-white shadow-[0_24px_60px_-20px_rgb(255_106_0/0.65)]">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-[2rem] border border-accent/30"
                  />
                  <Trophy className="size-10" aria-hidden="true" />
                </span>

                <p className="mt-8 font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
                  District V
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-white/60">
                  <MapPin className="size-4 text-accent" aria-hidden="true" />
                  Lagos State Education
                </p>
              </div>

              <div className="lg:col-span-8 lg:border-l lg:border-white/10 lg:pl-12">
                <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">
                  Awards &amp; Recognition
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
                  Over 30 Schools <span className="text-accent">Trained</span>
                </h2>
                <span aria-hidden="true" className="mt-5 block h-1 w-14 rounded-full bg-accent" />

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
                  RoboMetrics Academy has trained students across{' '}
                  <strong className="font-semibold text-white">Lagos State Education District V</strong>,
                  training over 30 schools on robotics education and practical learning — building
                  interest and exposure through our commitment.
                </p>

                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {recognitionPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-white/75">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
