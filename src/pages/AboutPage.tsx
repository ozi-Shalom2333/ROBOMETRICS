import { ArrowUpRight, Globe, MapPin, MessageCircle, Sparkles } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Media } from '@/components/ui/Media'
import { PageCta } from '@/components/ui/PageCta'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { coreTeam, leaderProfile, purposeItems } from '@/data/pages'
import { usePageMeta } from '@/hooks/usePageMeta'
import { assets } from '@/lib/assets'
import { cn } from '@/lib/utils'

function SocialBadgeIcon({ kind }: { kind: 'website' | 'instagram' | 'x' | 'tiktok' | 'whatsapp' }) {
  switch (kind) {
    case 'website':
      return <Globe className="size-4" aria-hidden="true" />
    case 'whatsapp':
      return <MessageCircle className="size-4" aria-hidden="true" />
    case 'instagram':
      return (
        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'x':
      return (
        <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
        </svg>
      )
  }
}

export function AboutPage() {
  usePageMeta({
    title: 'About Us — RoboMetrics Academy',
    description:
      'Discover who we are, our mission and vision, and the leadership team inspiring young minds across Lagos through robotics and coding.',
  })

  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="About"
        highlight="RoboMetrics"
        description="Discover who we are, what drives us, and the people working together to inspire the next generation through robotics and software development."
        breadcrumb="About Us"
        image={assets.pageHeroes.about}
        imageAlt="RoboMetrics Academy students collaborating during a technology session"
      />

      {/* Who We Are */}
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
                  src={assets.pageMedia.aboutIntro}
                  alt="Students learning together at a RoboMetrics Academy workshop"
                  wrapperClassName="relative aspect-[4/3] rounded-panel shadow-lift"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-pill bg-white/95 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.12em] text-navy-700 uppercase shadow-sm backdrop-blur sm:top-5 sm:left-5">
                  <MapPin className="size-3 text-accent" aria-hidden="true" />
                  Lagos, Nigeria
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionHeading
                align="left"
                eyebrow="Who We Are"
                title={
                  <>
                    We Are <span className="text-accent">RoboMetrics Academy</span>
                  </>
                }
              />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-body/90">
                <p>
                  RoboMetrics Academy is a dedicated team passionate about introducing young minds
                  to the exciting world of robotics and software development.
                </p>
                <p>
                  We believe technology education should be practical, engaging, and inspiring. Our
                  goal is to create welcoming opportunities for learners to explore ideas, develop
                  real-world skills, and turn their creativity into tangible projects.
                </p>
              </div>

              <blockquote className="mt-7 rounded-r-xl border-l-4 border-accent bg-surface px-5 py-4 text-sm font-semibold leading-relaxed text-navy-700 sm:text-base">
                &ldquo;Building skills. Inspiring creativity. Developing tomorrow&apos;s
                innovators.&rdquo;
              </blockquote>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Purpose"
              title={
                <>
                  What <span className="text-accent">Drives Us</span>
                </>
              }
              description="Our direction is guided by a clear purpose: helping young people discover their abilities and use technology creatively."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            {purposeItems.map((item, index) => {
              const Icon = item.icon

              return (
                <Reveal key={item.title} delay={index * 0.08} className="h-full">
                  <article className="group flex h-full flex-col rounded-panel border border-line border-b-[3px] border-b-accent bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-9">
                    <span className="grid size-13 place-items-center rounded-xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>

                    <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.02em] text-navy-600">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-base leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Leadership"
              title={
                <>
                  Meet Our <span className="text-accent">Leader</span>
                </>
              }
              description="Every great team needs direction and purpose. Meet the leader guiding the RoboMetrics Academy mission."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-panel border border-line bg-white shadow-lift">
              <div className="grid lg:grid-cols-12">
                <div className="relative isolate flex flex-col justify-between overflow-hidden bg-navy-900 p-8 text-white sm:p-10 lg:col-span-5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 -z-10 size-64 rounded-full bg-accent/20 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]"
                  />

                  <div>
                    <div className="inline-flex size-20 items-center justify-center rounded-2xl bg-accent font-display text-2xl font-extrabold tracking-tight text-white shadow-[0_18px_40px_-14px_rgb(255_106_0/0.75)]">
                      {leaderProfile.initials}
                    </div>
                    <p className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-accent uppercase">
                      <Sparkles className="size-3.5" aria-hidden="true" />
                      Team Leadership
                    </p>
                  </div>

                  <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6">
                    {leaderProfile.highlights.map((item) => (
                      <div key={item.label}>
                        <dt className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                          {item.value}
                        </dt>
                        <dd className="mt-1 text-xs leading-snug text-white/65">{item.label}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-12">
                  <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-navy-600 sm:text-3xl">
                    {leaderProfile.name}
                  </h3>
                  <p className="mt-2 text-xs font-bold tracking-[0.16em] text-accent uppercase">
                    {leaderProfile.role}
                  </p>
                  <span aria-hidden="true" className="mt-5 block h-1 w-12 rounded-full bg-accent" />

                  <div className="mt-5 space-y-4 text-base leading-relaxed text-body/90">
                    {leaderProfile.summary.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Core Team */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="The People Behind RoboMetrics"
              title={
                <>
                  Meet Our <span className="text-accent">Core Team</span>
                </>
              }
              description="Meet the dedicated educators and builders working together to make robotics and coding approachable for every learner."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreTeam.map((member, index) => (
              <Reveal key={member.name} delay={index * 0.07} className="h-full">
                <article className="group flex h-full flex-col items-center rounded-panel border border-line bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-lift sm:p-7">
                  <div
                    aria-hidden="true"
                    className={cn(
                      'grid size-20 place-items-center rounded-2xl font-display text-xl font-extrabold text-white shadow-sm transition-transform duration-300 group-hover:scale-105',
                      member.focus === 'Software' ? 'bg-navy-600' : 'bg-accent',
                    )}
                  >
                    {member.initials}
                  </div>

                  <span className="mt-5 rounded-pill bg-surface px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-navy-700 uppercase">
                    {member.focus}
                  </span>

                  <h3 className="mt-3 text-lg font-extrabold tracking-[-0.015em] text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed font-medium text-muted">
                    {member.role}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t border-line pt-4 w-full">
                    {member.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} — ${link.label}`}
                        title={link.label}
                        className="grid size-9 place-items-center rounded-lg border border-line bg-surface text-body transition-colors hover:border-accent/40 hover:bg-accent-soft hover:text-accent"
                      >
                        <SocialBadgeIcon kind={link.kind} />
                      </a>
                    ))}
                    {member.links.length === 1 ? (
                      <a
                        href={member.links[0].href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-navy-700 transition-colors hover:text-accent"
                      >
                        Connect
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <PageCta
        tone="accent"
        eyebrow="Join The Journey"
        title="Be Part Of The Future"
        description="Discover what becomes possible when curiosity meets robotics and software development at your school."
        primaryLabel="Contact RoboMetrics"
        primaryTo="/contact"
      />
    </>
  )
}
