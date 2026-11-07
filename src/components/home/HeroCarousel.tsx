import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useState, type KeyboardEvent } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { Media } from '@/components/ui/Media'
import { heroSlides } from '@/data/home'
import { cn } from '@/lib/utils'

const AUTOPLAY_MS = 6500

export function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const reduceMotion = useReducedMotion()

  const active = heroSlides[index]

  const advance = useCallback((step: number) => {
    setDirection(step)
    setIndex((current) => (current + step + heroSlides.length) % heroSlides.length)
  }, [])

  const goTo = (next: number) => {
    if (next === index) return
    setDirection(next > index ? 1 : -1)
    setIndex(next)
  }

  useEffect(() => {
    if (paused || interacting || reduceMotion) return

    const timer = window.setInterval(() => advance(1), AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [advance, interacting, paused, reduceMotion])

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      advance(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      advance(-1)
    }
  }

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -450) {
      advance(1)
    } else if (info.offset.x > 60 || info.velocity.x > 450) {
      advance(-1)
    }
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="RoboMetrics Academy highlights"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setInteracting(false)
      }}
      className="relative isolate overflow-hidden bg-navy-950 text-white"
    >
      {heroSlides.map((slide, slideIndex) => (
        <div
          key={slide.id}
          aria-hidden="true"
          className={cn(
            'absolute inset-0 transition-opacity duration-700 ease-out',
            slideIndex === index ? 'opacity-100' : 'opacity-0',
          )}
        >
          <Media
            src={slide.image}
            alt=""
            priority={slideIndex === 0}
            wrapperClassName="absolute inset-0"
            className={cn(
              'h-full w-full object-cover transition-transform duration-[8000ms] ease-linear',
              slideIndex === index ? 'scale-105' : 'scale-100',
            )}
          />
        </div>
      ))}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(95deg,rgba(10,20,48,0.97)_0%,rgba(10,20,48,0.9)_38%,rgba(10,20,48,0.55)_68%,rgba(10,20,48,0.25)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-navy-950/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />

      <div className="container-page relative z-10 flex min-h-[660px] flex-col justify-center pt-16 pb-44 sm:min-h-[700px] lg:min-h-[740px]">
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.div
            key={active.id}
            custom={direction}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * 42 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -24 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            drag={reduceMotion ? false : 'x'}
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.06}
            onDragEnd={handleDragEnd}
            className="max-w-4xl"
          >
            <p className="inline-flex items-center gap-2.5 rounded-pill border border-white/15 bg-white/[0.06] px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-white/80 uppercase backdrop-blur-sm sm:text-[11px]">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {active.eyebrow}
            </p>

            <h1 className="mt-6 font-display text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.03] font-extrabold tracking-[-0.045em] text-white">
              {active.title} <span className="text-accent">{active.highlight}</span>{' '}
              {active.titleEnd}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              {active.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink to={active.cta.to} size="lg">
                {active.cta.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline-light" size="lg">
                Talk to us
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6">
          <div className="flex items-center gap-2">
            {heroSlides.map((slide, slideIndex) => {
              const isActive = slideIndex === index

              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(slideIndex)}
                  aria-label={`Go to slide ${slideIndex + 1}: ${slide.title} ${slide.highlight}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group flex items-center gap-2 py-2"
                >
                  <span
                    className={cn(
                      'text-[10px] font-bold tracking-[0.12em] tabular-nums transition-colors',
                      isActive ? 'text-accent' : 'text-white/45 group-hover:text-white/80',
                    )}
                  >
                    {String(slideIndex + 1).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-px transition-all duration-300',
                      isActive ? 'w-10 bg-accent' : 'w-5 bg-white/30 group-hover:bg-white/60',
                    )}
                  />
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((current) => !current)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              aria-pressed={paused}
              className="grid size-10 place-items-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              {paused ? (
                <Play className="size-4" aria-hidden="true" />
              ) : (
                <Pause className="size-4" aria-hidden="true" />
              )}
            </button>

            <span aria-hidden="true" className="mx-1 h-6 w-px bg-white/15" />

            <button
              type="button"
              onClick={() => advance(-1)}
              aria-label="Previous slide"
              className="grid size-10 place-items-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => advance(1)}
              aria-label="Next slide"
              className="grid size-10 place-items-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
