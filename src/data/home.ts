import { Lightbulb, Users, Wrench, type LucideIcon } from 'lucide-react'
import { assets } from '@/lib/assets'

export type HeroSlide = {
  id: string
  image: string
  imageAlt: string
  eyebrow: string
  title: string
  highlight: string
  titleEnd: string
  description: string
  cta: { label: string; to: string }
}

export const heroSlides: ReadonlyArray<HeroSlide> = [
  {
    id: 'innovators',
    image: assets.hero.robotics,
    imageAlt: 'Learners building and testing robots at a RoboMetrics workshop',
    eyebrow: 'Robotics & Coding Education · Lagos, Nigeria',
    title: 'Empowering',
    highlight: 'Next-Gen Innovators',
    titleEnd: 'Through Robotics and Coding',
    description:
      'We inspire students to discover the world of robotics and software development through practical learning, creativity and innovation.',
    cta: { label: 'Explore Our Solutions', to: '/programs' },
  },
  {
    id: 'ideas',
    image: assets.hero.creativity,
    imageAlt: 'Students collaborating on a technology project',
    eyebrow: 'Hands-on Learning · Real Projects',
    title: 'Turning',
    highlight: 'Creative Ideas',
    titleEnd: 'Into Real-World Projects',
    description:
      'Discover practical learning experiences that encourage young minds to build, create and solve problems through technology.',
    cta: { label: 'View Our Projects', to: '/projects' },
  },
  {
    id: 'future',
    image: assets.hero.future,
    imageAlt: 'A RoboMetrics learner presenting a robotics project',
    eyebrow: 'Preparing For What Comes Next',
    title: 'Preparing',
    highlight: 'Young Minds',
    titleEnd: 'For A Technology-Driven Future',
    description:
      'At RoboMetrics Academy, learning goes beyond theory. We encourage students to explore, experiment and bring their ideas to life.',
    cta: { label: 'Discover RoboMetrics', to: '/about' },
  },
]

export const heroStats = [
  { value: '30+', label: 'Schools trained', detail: 'Across Lagos State' },
  { value: '1,000+', label: 'Students & teachers', detail: 'Equipped with skills' },
  { value: '2', label: 'Learning pathways', detail: 'Robotics & software' },
  { value: '100%', label: 'Practical learning', detail: 'Built around projects' },
] as const

export type Solution = {
  id: string
  number: string
  title: string
  description: string
  image: string
  imageAlt: string
  to: string
  icon: LucideIcon
}

export const solutions: ReadonlyArray<Solution> = [
  {
    id: 'robotics',
    number: '01',
    title: 'Robotics',
    description:
      'Discover the world of robotics through practical building, programming and hands-on projects that encourage creativity and problem-solving.',
    image: assets.programs.robotics,
    imageAlt: 'Young learners assembling a robot in a RoboMetrics class',
    to: '/programs#robotics',
    icon: Lightbulb,
  },
  {
    id: 'software',
    number: '02',
    title: 'Software Development',
    description:
      'Introduce students to coding and the process of creating websites, applications and useful digital solutions.',
    image: assets.programs.software,
    imageAlt: 'Students learning to code during a software development session',
    to: '/programs#software',
    icon: Wrench,
  },
]

export type Value = {
  title: string
  description: string
  icon: LucideIcon
}

export const values: ReadonlyArray<Value> = [
  {
    icon: Lightbulb,
    title: 'Creative Thinking',
    description:
      'Encouraging students to explore ideas and approach challenges creatively.',
  },
  {
    icon: Wrench,
    title: 'Practical Learning',
    description:
      'Giving students opportunities to learn by building and creating real projects.',
  },
  {
    icon: Users,
    title: 'Teamwork',
    description:
      'Developing collaboration and communication through shared learning experiences.',
  },
]

export type Project = {
  title: string
  category: string
  description: string
  image: string
  imageAlt: string
}

export const projects: ReadonlyArray<Project> = [
  {
    title: 'Robotics Project',
    category: 'Robotics',
    description: 'A practical project demonstrating creativity and robotics skills.',
    image: assets.projects.robotics,
    imageAlt: 'A student-built robotics project',
  },
  {
    title: 'Student Innovation',
    category: 'Innovation',
    description:
      'A creative student project developed through teamwork and experimentation.',
    image: assets.projects.innovation,
    imageAlt: 'Students collaborating on an innovation project',
  },
  {
    title: 'Software Project',
    category: 'Software',
    description:
      'A digital project showcasing coding and software development skills.',
    image: assets.projects.software,
    imageAlt: 'A learner presenting a software project',
  },
]

export type GalleryMoment = {
  title: string
  description: string
  image: string
  imageAlt: string
}

export const galleryMoments: ReadonlyArray<GalleryMoment> = [
  {
    title: 'Robotics Learning',
    description: 'Exploring robotics through practical learning.',
    image: assets.gallery.learning,
    imageAlt: 'Learners exploring robotics in a practical session',
  },
  {
    title: 'Team Collaboration',
    description: 'Sharing ideas and learning together.',
    image: assets.gallery.collaboration,
    imageAlt: 'Students collaborating during an academy activity',
  },
  {
    title: 'Practical Sessions',
    description: 'Turning ideas into practical projects.',
    image: assets.gallery.sessions,
    imageAlt: 'A hands-on practical session at RoboMetrics Academy',
  },
]
