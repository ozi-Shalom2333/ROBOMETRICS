import { ArrowRight, Check, MapPin, Trophy } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Media } from '@/components/ui/Media'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { assets } from '@/lib/assets'

const highlights = [
  'Hands-on learning',
  'Creative problem-solving',
  'Collaborative projects',
  'Real-world skills',
]

export function IntroSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -top-3 -left-3 h-full w-full rounded-panel border-2 border-accent/25 sm:-top-4 sm:-left-4"
              />

              <Media
                src={assets.intro}
                alt="RoboMetrics learners and facilitators at an academy workshop"
                wrapperClassName="relative aspect-[4/3] rounded-panel shadow-lift"
              />

              <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-pill bg-white/95 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-navy-700 uppercase shadow-sm backdrop-blur">
                <MapPin className="size-3 text-accent" aria-hidden="true" />
                Lagos, Nigeria
              </span>

              <div className="absolute -bottom-6 right-2 rounded-2xl bg-navy-600 px-5 py-4 text-white shadow-lift ring-1 ring-white/10 sm:right-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-accent">
                    <Trophy className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-extrabold tracking-[-0.02em]">
                      1,000+
                    </p>
                    <p className="text-[11px] text-white/65">learners inspired</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              align="left"
              eyebrow="Welcome to RoboMetrics"
              title={
                <>
                  Inspiring The Next Generation Of{' '}
                  <span className="text-accent">Innovators</span>
                </>
              }
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-body/90">
              <p>
                RoboMetrics Academy is committed to introducing young minds to the exciting
                possibilities of robotics and software development.
              </p>
              <p>
                Through practical learning, creativity and collaborative projects, we help students
                develop skills that prepare them to create solutions for tomorrow.
              </p>
            </div>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>

            <ButtonLink to="/about" variant="navy" className="mt-8">
              Learn More About Us
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
