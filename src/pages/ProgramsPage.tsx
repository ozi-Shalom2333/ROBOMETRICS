import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Media } from '@/components/ui/Media'
import { PageCta } from '@/components/ui/PageCta'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { solutions } from '@/data/home'
import { learningBenefits, programDetails } from '@/data/pages'
import { usePageMeta } from '@/hooks/usePageMeta'
import { assets } from '@/lib/assets'
import { cn } from '@/lib/utils'

export function ProgramsPage() {
  usePageMeta({
    title: 'Our Solutions — RoboMetrics Academy',
    description:
      'Explore hands-on robotics and software development programs designed to build creativity, problem-solving, and technical confidence.',
  })

  return (
    <>
      <PageHero
        eyebrow="Learning by Doing"
        title="Explore Our"
        highlight="Programs"
        description="Discover learning experiences designed to develop creativity, practical knowledge, and problem-solving through robotics and software development."
        breadcrumb="Solutions"
        image={assets.pageHeroes.programs}
        imageAlt="Students participating in RoboMetrics Academy robotics and coding programs"
        actions={
          <>
            <a
              href="#robotics"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-16px_rgb(255_106_0/0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-strong"
            >
              Robotics Pathway
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#software"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
            >
              Software Pathway
            </a>
          </>
        }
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
                  src={assets.pageMedia.programsIntro}
                  alt="Learners participating in practical technology learning"
                  wrapperClassName="relative aspect-[4/3] rounded-panel shadow-lift"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionHeading
                align="left"
                eyebrow="Our Learning Areas"
                title={
                  <>
                    Building Skills For <span className="text-accent">Tomorrow</span>
                  </>
                }
              />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-body/90">
                <p>
                  At RoboMetrics Academy, we believe every learner has the potential to create
                  something meaningful. Our programs are structured to make technology education
                  engaging, practical, and inspiring.
                </p>
                <p>
                  We focus on two core pathways: robotics and software development. Through guided
                  projects, learners explore ideas, collaborate, and strengthen their
                  problem-solving abilities.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Pathway Cards (2-col balanced layout) */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What We Offer"
              title={
                <>
                  Two Pathways. <span className="text-accent">Room To Explore.</span>
                </>
              }
              description="Our learning areas give students structured opportunities to build, code, and apply technology."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon

              return (
                <Reveal key={solution.id} delay={index * 0.08} className="h-full">
                  <a
                    href={`#${solution.id}`}
                    className="group flex h-full flex-col overflow-hidden rounded-panel border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-lift"
                  >
                    <div className="relative">
                      <div className="relative overflow-hidden">
                        <Media
                          src={solution.image}
                          alt={solution.imageAlt}
                          wrapperClassName="aspect-[16/10]"
                          className="transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent"
                        />
                        <span className="absolute top-4 left-4 rounded-pill bg-white/95 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-navy-700 uppercase shadow-sm backdrop-blur sm:top-5 sm:left-5">
                          Pathway {solution.number}
                        </span>
                      </div>

                      <span className="absolute -bottom-6 right-6 z-10 grid size-12 place-items-center rounded-xl bg-white text-navy-600 shadow-card transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6 pt-8 sm:p-8 sm:pt-9">
                      <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-navy-600">
                        {solution.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                        {solution.description}
                      </p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-700 transition-colors group-hover:text-accent">
                        Discover {solution.title}
                        <ArrowRight
                          aria-hidden="true"
                          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </a>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Detailed Sections for #robotics and #software */}
      {programDetails.map((program, index) => {
        const Icon = program.icon
        const reversed = index % 2 === 1

        return (
          <section
            key={program.id}
            id={program.id}
            className={cn('scroll-mt-24 py-16 sm:py-20 lg:py-24', reversed ? 'bg-surface' : 'bg-white')}
          >
            <Container>
              <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <Reveal className={cn(reversed && 'lg:order-2')}>
                  <div className="relative">
                    <div
                      aria-hidden="true"
                      className={cn(
                        'absolute -top-3 h-full w-full rounded-panel border-2 border-accent/20 sm:-top-4',
                        reversed ? '-right-3 sm:-right-4' : '-left-3 sm:-left-4',
                      )}
                    />
                    <Media
                      src={program.image}
                      alt={program.imageAlt}
                      wrapperClassName="relative aspect-[4/3] rounded-panel shadow-lift"
                    />
                  </div>
                </Reveal>

                <Reveal delay={0.1} className={cn(reversed && 'lg:order-1')}>
                  <span className="inline-flex items-center gap-2 rounded-pill bg-accent-soft px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-accent uppercase">
                    <Icon className="size-3.5" aria-hidden="true" />
                    {program.badge}
                  </span>

                  <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-navy-600 sm:text-4xl">
                    {program.title}
                  </h2>
                  <p className="mt-2 text-base font-semibold text-ink/85">{program.subtitle}</p>
                  <span aria-hidden="true" className="mt-5 block h-1 w-14 rounded-full bg-accent" />

                  <div className="mt-5 space-y-4 text-base leading-relaxed text-body/90">
                    {program.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {program.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        {outcome}
                      </li>
                    ))}
                  </ul>

                  <ButtonLink
                    to={`/contact?subject=${encodeURIComponent(`${program.title} Program Enquiry`)}`}
                    variant="navy"
                    className="mt-8"
                  >
                    Enquire About {program.title}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </ButtonLink>
                </Reveal>
              </div>
            </Container>
          </section>
        )
      })}

      {/* What Learners Develop */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="The Learning Experience"
              title={
                <>
                  What Learners <span className="text-accent">Develop</span>
                </>
              }
              description="Our programs encourage students to build lasting capability while exploring their curiosity in technology."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {learningBenefits.map((benefit, index) => {
              const Icon = benefit.icon

              return (
                <Reveal key={benefit.title} delay={index * 0.06} className="h-full">
                  <div className="group flex h-full flex-col rounded-panel border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:bg-white hover:shadow-card sm:p-7">
                    <span className="grid size-12 place-items-center rounded-xl bg-white text-accent shadow-sm transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-extrabold text-navy-600">{benefit.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      <PageCta
        tone="navy"
        eyebrow="Bring RoboMetrics To Your School"
        title="Start Your Learning Journey"
        description="Explore the possibilities of robotics and software development with RoboMetrics Academy. Let’s tailor a program for your learners."
        primaryLabel="Discuss Your Needs"
        primaryTo="/contact?subject=School%20Program%20Enquiry"
      />
    </>
  )
}
