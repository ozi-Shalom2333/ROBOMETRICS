import { Container } from '@/components/ui/Container'
import { heroStats } from '@/data/home'

export function StatsStrip() {
  return (
    <section aria-label="RoboMetrics Academy at a glance" className="relative z-20 -mt-20">
      <Container>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-lift lg:grid-cols-4">
          {heroStats.map((stat) => (
            <li
              key={stat.label}
              className="group relative bg-white p-5 transition-colors hover:bg-surface sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
              />
              <p className="font-display text-3xl font-extrabold tracking-[-0.03em] text-navy-600 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">{stat.label}</p>
              <p className="mt-0.5 text-xs text-muted">{stat.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
