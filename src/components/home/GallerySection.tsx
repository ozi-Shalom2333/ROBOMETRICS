import { ArrowRight, Image as ImageIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Media } from '@/components/ui/Media'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { galleryMoments } from '@/data/home'

export function GallerySection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Explore Our Activities"
            title={
              <>
                Our <span className="text-accent">Gallery</span>
              </>
            }
            description="Moments, activities and experiences from the RoboMetrics Academy community."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {galleryMoments.map((moment, index) => (
            <Reveal key={moment.title} delay={index * 0.08}>
              <Link
                to="/gallery"
                className="group relative block overflow-hidden rounded-card bg-navy-900 shadow-card"
              >
                <Media
                  src={moment.image}
                  alt={moment.imageAlt}
                  wrapperClassName="aspect-[4/5] sm:aspect-[4/3] md:aspect-[4/5]"
                  className="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.16em] text-accent uppercase">
                      Academy Moment
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-white">{moment.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/65">
                      {moment.description}
                    </p>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors duration-300 group-hover:bg-accent">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <ButtonLink to="/gallery" variant="navy">
            <ImageIcon className="size-4" aria-hidden="true" />
            Explore Gallery
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
