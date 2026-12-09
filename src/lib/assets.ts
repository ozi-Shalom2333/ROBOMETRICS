/**
 * Central asset manifest.
 *
 * The legacy site referenced 44 images that were never committed. These
 * slots map every visual to the photography that does exist, so replacing
 * artwork later only requires swapping files in /public/images — no
 * component changes.
 */
export const assets = {
  logo: '/images/logo.jpg',
  logoMark: '/images/logo-mark.jpg',

  hero: {
    robotics: '/images/hero-1.jpg',
    creativity: '/images/hero-2.jpg',
    future: '/images/hero-3.jpg',
  },

  intro: '/images/intro-workshop.jpg',

  programs: {
    robotics: '/images/program-robotics.jpg',
    software: '/images/program-software.jpg',
  },

  projects: {
    robotics: '/images/project-1.jpg',
    innovation: '/images/project-2.jpg',
    software: '/images/project-3.jpg',
  },

  gallery: {
    learning: '/images/gallery-1.jpg',
    collaboration: '/images/gallery-2.jpg',
    sessions: '/images/gallery-3.jpg',
  },

  pageHeroes: {
    about: '/images/about-hero.jpg',
    careers: '/images/careers-hero.jpg',
    contact: '/images/contact-hero.jpg',
    events: '/images/events-hero.jpg',
    gallery: '/images/gallery-hero.jpg',
    programs: '/images/programs-hero.jpg',
    store: '/images/gallery-hero.jpg',
  },

  pageMedia: {
    aboutIntro: '/images/about-intro.jpg',
    programsIntro: '/images/programs-intro.jpg',
    roboticsDetail: '/images/robotics-detail.jpg',
    softwareDetail: '/images/software-detail.jpg',
  },

  workshops: {
    groupLaptop: '/images/workshop-1.jpg',
    facilitatorTalk: '/images/workshop-2.jpg',
    mentorKit: '/images/workshop-3.jpg',
    classroomSession: '/images/workshop-4.jpg',
    robotDemo: '/images/workshop-5.jpg',
    lineFollower: '/images/workshop-6.jpg',
    labOverview: '/images/workshop-7.jpg',
  },
} as const
