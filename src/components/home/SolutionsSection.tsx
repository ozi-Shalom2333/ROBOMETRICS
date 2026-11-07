import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { Media } from '@/components/ui/Media'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { solutions } from '@/data/home'

export function SolutionsSection() {
  return (
    <section className="bg-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What We Do"
            title={
              <>
                Our <span className="text-accent">Solutions</span>
              </>
            }
            description="We provide learning opportunities that encourage creativity, practical skills and technological innovation."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon

            return (
              <Reveal key={solution.id} delay={index * 0.1} className="h-full">
                <Link
                  to={solution.to}
                  className="group flex h-full flex-col overflow-hidden rounded-panel border border-line bg-white shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-navy-200 hover:shadow-lift"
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

                      <span className="absolute top-5 left-5 rounded-pill bg-white/95 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-navy-700 uppercase shadow-sm backdrop-blur">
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
                      Read More
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/programs"
            className="group inline-flex items-center gap-2 text-sm font-bold text-navy-700 transition-colors hover:text-accent"
          >
            Compare both learning pathways
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </Container>
    </section>
  )
}
