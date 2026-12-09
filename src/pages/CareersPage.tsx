import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Media } from '@/components/ui/Media'
import { PageCta } from '@/components/ui/PageCta'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { careerPaths, careerSteps } from '@/data/pages'
import { usePageMeta } from '@/hooks/usePageMeta'
import { assets } from '@/lib/assets'

export function CareersPage() {
  usePageMeta({
    title: 'Careers — RoboMetrics Academy',
    description:
      'Explore career paths and mentoring opportunities in robotics and software development at RoboMetrics Academy.',
  })

  return (
    <>
      <PageHero
        eyebrow="Grow With Us"
        title="Build Your Future With"
        highlight="RoboMetrics"
        description="Explore exciting paths in robotics and software development. Discover your interests, sharpen your skills, and help inspire the next generation of innovators."
        breadcrumb="Careers"
        image={assets.pageHeroes.careers}
        imageAlt="Mentors and learners collaborating on robotics and coding projects"
      />

      {/* Intro */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -top-3 -left-3 h-full w-full rounded-panel border-2 border-accent/25 sm:-top-4 sm:-left-4"
                />
                <Media
                  src={assets.workshops.mentorKit}
                  alt="RoboMetrics facilitator mentoring students in a robotics workshop"
                  wrapperClassName="relative aspect-[4/3] rounded-panel shadow-lift"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionHeading
                align="left"
                eyebrow="Explore Opportunities"
                title={
                  <>
                    Discover What You Can <span className="text-accent">Become</span>
                  </>
                }
              />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-body/90">
                <p>
                  At RoboMetrics Academy, we believe curiosity, creativity, and continuous learning
                  open doors to meaningful opportunities — both for students discovering technology
                  and for mentors eager to teach it.
                </p>
                <p>
                  Interested in facilitating robotics workshops, teaching coding fundamentals, or
                  supporting school outreach? Reach out to introduce yourself and share how you
                  would like to contribute.
                </p>
              </div>

              <ButtonLink
                to="/contact?subject=Careers%20%26%20Mentoring%20Application"
                variant="navy"
                className="mt-8"
              >
                Express Interest
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Career Paths (centered 2-column grid) */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Career Opportunities"
              title={
                <>
                  Explore Your <span className="text-accent">Career Paths</span>
                </>
              }
              description="Discover the exciting disciplines connected to the two main areas of focus at RoboMetrics Academy."
            />
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-8">
            {careerPaths.map((path, index) => {
              const Icon = path.icon

              return (
                <Reveal key={path.id} delay={index * 0.08} className="h-full">
                  <article className="group flex h-full flex-col rounded-panel border border-line border-b-[3px] border-b-accent bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-9">
                    <div className="flex items-center justify-between gap-4">
                      <span className="grid size-13 place-items-center rounded-xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <span className="rounded-pill bg-navy-50 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-navy-700 uppercase">
                        {path.badge}
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.02em] text-navy-600">
                      {path.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                      {path.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                      {path.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2 text-sm font-medium text-ink">
                          <CheckCircle2 className="size-4 shrink-0 text-accent" aria-hidden="true" />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={path.to}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-700 transition-colors hover:text-accent"
                    >
                      {path.linkLabel}
                      <ArrowRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      {/* How To Build Your Future */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Your Journey"
              title={
                <>
                  How To Build Your <span className="text-accent">Future</span>
                </>
              }
              description="Every great career starts with curiosity and practice. Here are three steps to begin exploring your strengths."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
            {careerSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08} className="h-full">
                <div className="relative flex h-full flex-col items-center rounded-panel border border-line bg-surface p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card sm:p-8">
                  <span className="grid size-14 place-items-center rounded-full bg-navy-600 font-display text-lg font-extrabold text-white shadow-sm">
                    {step.number}
                  </span>
                  <h3 className="mt-6 text-xl font-extrabold tracking-[-0.015em] text-navy-600">
                    {step.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <PageCta
        tone="navy"
        eyebrow="Careers & Mentorship"
        title="Let’s Build The Future Together"
        description="Have questions about facilitating, mentoring, or learning opportunities with RoboMetrics Academy? Tell us about your interests."
        primaryLabel="Get In Touch"
        primaryTo="/contact?subject=Careers%20%26%20Mentoring%20Enquiry"
      />
    </>
  )
}
