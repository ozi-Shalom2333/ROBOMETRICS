import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Media } from '@/components/ui/Media'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { projects } from '@/data/home'

export function ProjectsSection() {
  return (
    <section className="bg-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What We Create"
            title={
              <>
                Featured <span className="text-accent">Projects</span>
              </>
            }
            description="Take a look at some of the projects and ideas developed through our learning activities."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.08} className="h-full">
              <Link
                to="/projects"
                className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
              >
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
                  <span className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-white/90 text-navy-700 opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold tracking-[-0.01em] text-ink">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] text-navy-700 uppercase transition-colors group-hover:text-accent">
                    View project
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <ButtonLink to="/projects">
            View All Projects
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
