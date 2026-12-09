import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Media } from '@/components/ui/Media'
import { PageCta } from '@/components/ui/PageCta'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import {
  galleryCategories,
  galleryPhotos,
  type GalleryCategory,
} from '@/data/pages'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useScrollLock } from '@/hooks/useScrollLock'
import { assets } from '@/lib/assets'
import { cn } from '@/lib/utils'

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  usePageMeta({
    title: 'Our Gallery — RoboMetrics Academy',
    description:
      'Explore workshops, robotics testing, coding sessions, and community learning moments across RoboMetrics Academy.',
  })

  const filteredPhotos =
    selectedCategory === 'All'
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === selectedCategory)

  const activePhoto = activeIndex !== null ? filteredPhotos[activeIndex] ?? null : null

  useScrollLock(activePhoto !== null)
  useFocusTrap(activePhoto !== null, modalRef, () => setActiveIndex(null))

  useEffect(() => {
    if (activeIndex === null) return

    const handleArrows = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActiveIndex((current) =>
          current === null ? 0 : (current + 1) % filteredPhotos.length,
        )
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActiveIndex((current) =>
          current === null ? 0 : (current - 1 + filteredPhotos.length) % filteredPhotos.length,
        )
      }
    }

    document.addEventListener('keydown', handleArrows)
    return () => document.removeEventListener('keydown', handleArrows)
  }, [activeIndex, filteredPhotos.length])

  return (
    <>
      <PageHero
        eyebrow="Inside The Academy"
        title="Explore Our"
        highlight="Gallery"
        description="Take a closer look at the moments, workshops, and practical learning experiences that make up life at RoboMetrics Academy."
        breadcrumb="Gallery"
        image={assets.pageHeroes.gallery}
        imageAlt="RoboMetrics Academy students during a hands-on workshop"
      />

      {/* Intro */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="A Look Into Our World"
                title={
                  <>
                    Creativity, Learning <span className="text-accent">&amp; Innovation</span>
                  </>
                }
              />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-body/90">
                <p>
                  Every picture tells a story. Our gallery captures the real classroom moments,
                  collaborative problem-solving, and creative projects built by learners at
                  RoboMetrics Academy.
                </p>
                <p>
                  From calibrating line-following robots to writing code side by side on laptops,
                  explore the moments that shape our growing STEM community across Lagos.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -top-3 -right-3 h-full w-full rounded-panel border-2 border-accent/25 sm:-top-4 sm:-right-4"
                />
                <Media
                  src={assets.workshops.labOverview}
                  alt="Students working with laptops and robotics kits across a science lab"
                  wrapperClassName="relative aspect-[4/3] rounded-panel shadow-lift"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Filterable Photo Grid */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Photo Collection"
              title={
                <>
                  Moments Worth <span className="text-accent">Sharing</span>
                </>
              }
              description="Filter by learning area or select any photograph to inspect it up close."
            />
          </Reveal>

          <div
            role="group"
            aria-label="Filter gallery by category"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {galleryCategories.map((category) => {
              const active = selectedCategory === category

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(category)
                    setActiveIndex(null)
                  }}
                  className={cn(
                    'rounded-pill px-5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase transition-all duration-200',
                    active
                      ? 'bg-navy-600 text-white shadow-sm'
                      : 'border border-line bg-white text-body hover:border-navy-200 hover:text-navy-700',
                  )}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo, index) => (
              <Reveal key={photo.id} delay={index * 0.04}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group relative block w-full overflow-hidden rounded-panel bg-navy-900 text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <Media
                    src={photo.image}
                    alt={photo.imageAlt}
                    wrapperClassName="aspect-[4/3]"
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent"
                  />

                  <span className="absolute top-4 left-4 rounded-pill bg-white/95 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-navy-700 uppercase backdrop-blur">
                    {photo.category}
                  </span>

                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
                  >
                    <Expand className="size-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-lg font-bold text-white">{photo.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      {photo.description}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <PageCta
        tone="navy"
        eyebrow="Be Part Of Our Next Story"
        title="Bring Hands-On Learning To Your School"
        description="Discover how RoboMetrics Academy makes robotics and software development engaging for your learners."
        primaryLabel="Explore Our Programs"
        primaryTo="/programs"
      />

      {/* Accessible Lightbox */}
      {activePhoto ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-panel border border-white/15 bg-navy-900 text-white shadow-lift"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <span className="text-[10px] font-bold tracking-[0.16em] text-accent uppercase">
                  {activePhoto.category} · {String((activeIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(filteredPhotos.length).padStart(2, '0')}
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-white">{activePhoto.title}</h2>
              </div>

              <button
                type="button"
                data-autofocus
                onClick={() => setActiveIndex(null)}
                aria-label="Close image viewer"
                className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-navy-950">
              <img
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                className="max-h-[65vh] w-full object-contain"
              />

              {filteredPhotos.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((current) =>
                        current === null
                          ? 0
                          : (current - 1 + filteredPhotos.length) % filteredPhotos.length,
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-navy-950/75 text-white backdrop-blur transition-colors hover:bg-accent"
                  >
                    <ChevronLeft className="size-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((current) =>
                        current === null ? 0 : (current + 1) % filteredPhotos.length,
                      )
                    }
                    aria-label="Next photo"
                    className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-navy-950/75 text-white backdrop-blur transition-colors hover:bg-accent"
                  >
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="border-t border-white/10 px-5 py-4 sm:px-6">
              <p className="text-sm leading-relaxed text-white/80">{activePhoto.description}</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
