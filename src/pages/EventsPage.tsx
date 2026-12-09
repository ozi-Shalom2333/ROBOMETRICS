import { ArrowRight, CalendarDays, Image as ImageIcon } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Media } from '@/components/ui/Media'
import { PageCta } from '@/components/ui/PageCta'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { eventHighlights, eventTracks } from '@/data/pages'
import { usePageMeta } from '@/hooks/usePageMeta'
import { assets } from '@/lib/assets'

const eventMoments = [
  {
    image: assets.workshops.robotDemo,
    alt: 'Students watching an mBot robot test in a workshop',
    caption: 'Live Robotics Demos',
  },
  {
    image: assets.workshops.groupLaptop,
    alt: 'Learners collaborating around a laptop',
    caption: 'Team Coding Sessions',
  },
  {
    image: assets.workshops.mentorKit,
    alt: 'Facilitator guiding students with robotics hardware',
    caption: 'Guided Mentorship',
  },
]

export function EventsPage() {
  usePageMeta({
    title: 'Events & Workshops — RoboMetrics Academy',
    description:
      'Explore school robotics workshops, software demonstrations, and community learning events at RoboMetrics Academy.',
  })

  return (
    <>
      <PageHero
        eyebrow="What’s Happening At RoboMetrics"
        title="Discover Our"
        highlight="Events"
        description="Explore the workshops, school outreach programs, and community moments that bring RoboMetrics learners and educators together."
        breadcrumb="Events"
        image={assets.pageHeroes.events}
        imageAlt="RoboMetrics Academy students participating in a workshop event"
      />

      {/* Intro */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Events & Activities"
                title={
                  <>
                    Learning Beyond <span className="text-accent">The Classroom</span>
                  </>
                }
              />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-body/90">
                <p>
                  At RoboMetrics Academy, learning goes beyond routine lessons. Workshops, school
                  labs, and showcases give students space to share ideas, test prototypes, and
                  celebrate their curiosity.
                </p>
                <p>
                  Partner schools and communities can schedule robotics or software workshops per
                  term or cohort. Reach out to plan an engaging STEM session for your learners.
                </p>
              </div>

              <ButtonLink
                to="/contact?subject=Book%20a%20School%20Workshop%20or%20Event"
                variant="navy"
                className="mt-8"
              >
                Plan an Event With Us
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -top-3 -right-3 h-full w-full rounded-panel border-2 border-accent/25 sm:-top-4 sm:-right-4"
                />
                <Media
                  src={assets.workshops.classroomSession}
                  alt="RoboMetrics facilitators leading a school workshop session"
                  wrapperClassName="relative aspect-[4/3] rounded-panel shadow-lift"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Event Tracks */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Stay Informed"
              title={
                <>
                  Workshops &amp; <span className="text-accent">Activities</span>
                </>
              }
              description="Explore the event formats we run with schools, student groups, and educators across Lagos."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {eventTracks.map((event, index) => {
              const Icon = event.icon

              return (
                <Reveal key={event.title} delay={index * 0.08} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-panel border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-lift">
                    <div className="relative overflow-hidden">
                      <Media
                        src={event.image}
                        alt={event.imageAlt}
                        wrapperClassName="aspect-[16/10]"
                        className="transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-pill bg-white/95 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-navy-700 uppercase backdrop-blur">
                        {event.badge}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>

                      <h3 className="mt-5 text-xl font-extrabold tracking-[-0.015em] text-navy-600">
                        {event.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                        {event.description}
                      </p>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-4 text-xs font-semibold text-navy-700">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="size-3.5 text-accent" aria-hidden="true" />
                          {event.schedule}
                        </span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Event Highlights */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What To Expect"
              title={
                <>
                  Our Event <span className="text-accent">Highlights</span>
                </>
              }
              description="Practical experiences designed to make technology learning collaborative, memorable, and confidence-building."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {eventHighlights.map((highlight, index) => {
              const Icon = highlight.icon

              return (
                <Reveal key={highlight.title} delay={index * 0.08} className="h-full">
                  <div className="flex h-full flex-col rounded-panel border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card">
                    <span className="grid size-12 place-items-center rounded-xl bg-white text-accent shadow-sm">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-extrabold text-navy-600">{highlight.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                      {highlight.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Event Moments */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Event Moments"
              title={
                <>
                  Memories From Our <span className="text-accent">Activities</span>
                </>
              }
              description="Highlights captured from our school robotics labs and practical student workshops."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {eventMoments.map((moment, index) => (
              <Reveal key={moment.caption} delay={index * 0.08}>
                <div className="group relative overflow-hidden rounded-panel bg-navy-900 shadow-card">
                  <Media
                    src={moment.image}
                    alt={moment.alt}
                    wrapperClassName="aspect-[4/3]"
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent"
                  />
                  <p className="absolute bottom-4 left-5 text-sm font-bold text-white">
                    {moment.caption}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <ButtonLink to="/gallery" variant="navy">
              <ImageIcon className="size-4" aria-hidden="true" />
              View Full Gallery
            </ButtonLink>
          </div>
        </Container>
      </section>

      <PageCta
        tone="accent"
        eyebrow="Host A Workshop"
        title="Stay Connected With RoboMetrics"
        description="Want to schedule a robotics or coding event at your school or ask about upcoming dates? Get in touch with our team."
        primaryLabel="Contact Us"
        primaryTo="/contact?subject=Event%20%26%20Workshop%20Enquiry"
      />
    </>
  )
}
