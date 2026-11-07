import { AwardsSection } from '@/components/home/AwardsSection'
import { CtaSection } from '@/components/home/CtaSection'
import { GallerySection } from '@/components/home/GallerySection'
import { HeroCarousel } from '@/components/home/HeroCarousel'
import { IntroSection } from '@/components/home/IntroSection'
import { ProjectsSection } from '@/components/home/ProjectsSection'
import { SolutionsSection } from '@/components/home/SolutionsSection'
import { StatsStrip } from '@/components/home/StatsStrip'
import { ValuesSection } from '@/components/home/ValuesSection'
import { usePageMeta } from '@/hooks/usePageMeta'

export function Home() {
  usePageMeta({
    title: 'RoboMetrics Academy — Robotics & Coding Education in Lagos',
    description:
      'RoboMetrics Academy inspires young minds through hands-on robotics and software development programs in Lagos, Nigeria.',
  })

  return (
    <>
      <HeroCarousel />
      <StatsStrip />
      <IntroSection />
      <SolutionsSection />
      <ValuesSection />
      <AwardsSection />
      <ProjectsSection />
      <GallerySection />
      <CtaSection />
    </>
  )
}
