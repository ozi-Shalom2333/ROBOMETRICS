import { ArrowRight, CheckCircle2, GraduationCap, PackageCheck, Wrench } from 'lucide-react'
import { useState } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageCta } from '@/components/ui/PageCta'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { storeCategories, storeProducts, type StoreCategory } from '@/data/pages'
import { usePageMeta } from '@/hooks/usePageMeta'
import { assets } from '@/lib/assets'
import { cn } from '@/lib/utils'

const storeGuidance = [
  {
    icon: PackageCheck,
    title: 'Classroom & School Bundles',
    description:
      'Equip an entire robotics club or computer lab with multi-kit school sets tailored to your class size.',
  },
  {
    icon: Wrench,
    title: 'Guided Kit Selection',
    description:
      'Not sure whether mBot, SPIKE Prime, or Arduino fits best? Our facilitators help match kits to learner age and goals.',
  },
  {
    icon: GraduationCap,
    title: 'Onboarding & Support',
    description:
      'Pair your robotics kits or laptops with teacher orientation and practical classroom activities.',
  },
]

export function StorePage() {
  const [selectedCategory, setSelectedCategory] = useState<StoreCategory>('All')

  usePageMeta({
    title: 'RoboMetrics Store — Robotics Kits & Learning Tools',
    description:
      'Explore quality robotics kits, programmable robots, Arduino starter kits, and learning laptops at RoboMetrics Academy.',
  })

  const filteredProducts =
    selectedCategory === 'All'
      ? storeProducts
      : storeProducts.filter((product) => product.category === selectedCategory)

  return (
    <>
      <PageHero
        eyebrow="Learn. Build. Create."
        title="RoboMetrics"
        highlight="Store"
        description="Discover quality robotics kits, programmable robots, Arduino electronics, and learning laptops to bring STEM ideas to life at school or home."
        breadcrumb="Store"
        image={assets.pageHeroes.store}
        imageAlt="RoboMetrics Academy robotics kits and practical learning tools"
        actions={
          <a
            href="#products"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-16px_rgb(255_106_0/0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-strong"
          >
            Explore Products
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        }
      />

      {/* Product Catalog */}
      <section id="products" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Products"
              title={
                <>
                  Tools For <span className="text-accent">Hands-On Discovery</span>
                </>
              }
              description="Robotics kits, microcontroller sets, and computers selected for classrooms, robotics clubs, and curious learners."
            />
          </Reveal>

          <div
            role="group"
            aria-label="Filter store items by category"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {storeCategories.map((category) => {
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
            {filteredProducts.map((product, index) => {
              const Icon = product.icon

              return (
                <Reveal key={product.id} delay={index * 0.05} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-panel border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-lift">
                    <div className="relative isolate flex h-44 flex-col justify-between overflow-hidden bg-navy-900 p-6 text-white">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-16 -right-12 -z-10 size-44 rounded-full bg-accent/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:36px_36px]"
                      />

                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-pill border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
                          {product.category}
                        </span>
                        <span className="text-[11px] font-semibold text-white/70">
                          {product.level}
                        </span>
                      </div>

                      <div className="flex items-end justify-between">
                        <span className="grid size-13 place-items-center rounded-2xl bg-accent text-white shadow-[0_14px_30px_-10px_rgb(255_106_0/0.7)] transition-transform duration-300 group-hover:scale-105">
                          <Icon className="size-6" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[11px] tracking-widest text-white/40 uppercase">
                          RM-{String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="text-xl font-extrabold tracking-[-0.015em] text-navy-600">
                        {product.name}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                        {product.description}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-line pt-4">
                        {product.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-xs font-medium text-ink">
                            <CheckCircle2 className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <ButtonLink
                        to={`/contact?subject=${encodeURIComponent(`Store Enquiry: ${product.name}`)}`}
                        variant="navy"
                        className="mt-6 w-full"
                      >
                        Enquire Now
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Guidance Strip */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Ordering & Support"
              title={
                <>
                  Built For Schools <span className="text-accent">&amp; Homes</span>
                </>
              }
              description="Availability, pricing, and bulk school recommendations are shared directly by our team so you get the right tools for your learners."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {storeGuidance.map((item, index) => {
              const Icon = item.icon

              return (
                <Reveal key={item.title} delay={index * 0.08} className="h-full">
                  <div className="flex h-full flex-col rounded-panel border border-line bg-white p-7 shadow-card">
                    <span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-extrabold text-navy-600">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                      {item.description}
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
        eyebrow="Product Enquiries"
        title="Interested In Any Of Our Kits?"
        description="Contact RoboMetrics Academy for current availability, classroom bundle options, and tailored kit recommendations."
        primaryLabel="Ask About Resources"
        primaryTo="/contact?subject=Store%20%26%20Kit%20Availability%20Enquiry"
      />
    </>
  )
}
