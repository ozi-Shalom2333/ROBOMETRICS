import { ArrowRight, CheckCircle2, Layers, Lightbulb, Rocket } from 'lucide-react'
import { useState } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Media } from '@/components/ui/Media'
import { PageCta } from '@/components/ui/PageCta'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import {
  projectCategories,
  studentProjects,
  type ProjectCategory,
} from '@/data/pages'
import { usePageMeta } from '@/hooks/usePageMeta'
import { assets } from '@/lib/assets'
import { cn } from '@/lib/utils'

const projectStages = [
  {
    icon: Lightbulb,
    title: '01 · Explore & Ideate',
    description:
      'Learners identify a real-world question or technical challenge and sketch out how sensors or software can solve it.',
  },
  {
    icon: Layers,
    title: '02 · Build & Program',
    description:
      'Teams assemble hardware mechanisms or write structured code, testing each component step by step.',
  },
  {
    icon: Rocket,
    title: '03 · Test & Showcase',
    description:
      'Students refine their prototypes through iteration and present working projects to classmates and educators.',
  },
]

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All')

  usePageMeta({
    title: 'Projects — RoboMetrics Academy',
    description:
      'Explore robotics, software, and innovation projects built by students through practical learning at RoboMetrics Academy.',
  })

  const filteredProjects =
    selectedCategory === 'All'
      ? studentProjects
      : studentProjects.filter((project) => project.category === selectedCategory)

  return (
    <>
      <PageHero
        eyebrow="Made by Learners"
        title="Student"
        highlight="Projects"
        description="Explore ideas and practical builds developed through teamwork, experimentation, and guided hands-on learning."
        breadcrumb="Projects"
        image={assets.hero.creativity}
        imageAlt="Students collaborating on robotics and software projects"
      />

      {/* Filterable Projects Showcase */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What We Create"
              title={
                <>
                  Small Ideas. <span className="text-accent">Real Prototypes.</span>
                </>
              }
              description="Projects give learners the chance to put new concepts into practice, solve real problems, and build confidence."
            />
          </Reveal>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'rounded-pill px-5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase transition-all duration-200',
                    active
                      ? 'bg-navy-600 text-white shadow-sm'
                      : 'border border-line bg-surface text-body hover:border-navy-200 hover:bg-white hover:text-navy-700',
                  )}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.05} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-lift">
                  <div className="relative overflow-hidden">
                    <Media
                      src={project.image}
                      alt={project.imageAlt}
                      wrapperClassName="aspect-[4/3]"
                      className="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent"
                    />
                    <span className="absolute top-4 left-4 rounded-pill bg-white/95 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-navy-700 uppercase backdrop-blur">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-extrabold tracking-[-0.015em] text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md bg-surface px-2.5 py-1 text-[11px] font-semibold text-navy-700"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <p className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-xs font-medium text-body">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-accent" aria-hidden="true" />
                      {project.outcome}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* How Students Build */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Project Method"
              title={
                <>
                  From Curiosity To <span className="text-accent">Working Build</span>
                </>
              }
              description="Every project follows a clear practical workflow so learners understand not just what works, but why."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {projectStages.map((stage, index) => {
              const Icon = stage.icon

              return (
                <Reveal key={stage.title} delay={index * 0.08} className="h-full">
                  <div className="flex h-full flex-col rounded-panel border border-line bg-white p-7 shadow-card">
                    <span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-extrabold text-navy-600">{stage.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                      {stage.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-10 flex justify-center">
            <ButtonLink to="/programs" variant="navy">
              Explore Our Programs
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <PageCta
        tone="navy"
        eyebrow="Start Creating"
        title="Ready To Build Something?"
        description="Bring hands-on robotics and software project sessions to your school or learning group."
        primaryLabel="Talk To Our Team"
        primaryTo="/contact?subject=Student%20Projects%20%26%20Workshops"
      />
    </>
  )
}
