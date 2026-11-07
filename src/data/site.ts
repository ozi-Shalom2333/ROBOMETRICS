export const site = {
  name: 'RoboMetrics Academy',
  shortName: 'RoboMetrics',
  tagline: 'Empowering young minds through robotics and software development.',
  description:
    'RoboMetrics Academy inspires students to discover robotics and software development through practical learning, creativity and innovation.',
  contact: {
    email: 'robometricsedu@gmail.com',
    phone: '07039833201',
    phoneHref: 'tel:+2347039833201',
    location: 'Lagos, Nigeria',
    hours: 'Monday – Friday, 9:00am – 5:00pm',
  },
  formEndpoint: 'https://formsubmit.co/robometricsedu@gmail.com',
  formCc: 'gideonogunbanwo@gmail.com,davidsonmike660@gmail.com',
  socials: {
    instagram: 'https://www.instagram.com/david.chukwuchebem/',
    linkedin: 'https://www.linkedin.com/in/david-chukwuchebem-13912734a/',
  },
} as const

export type NavItem = {
  label: string
  to: string
  children?: ReadonlyArray<{ label: string; to: string }>
}

export const navigation: ReadonlyArray<NavItem> = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Careers', to: '/careers' },
  {
    label: 'Solutions',
    to: '/programs',
    children: [
      { label: 'All Programs', to: '/programs' },
      { label: 'Robotics', to: '/programs#robotics' },
      { label: 'Software Development', to: '/programs#software' },
    ],
  },
  { label: 'Store', to: '/store' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Events', to: '/events' },
  { label: 'Contact Us', to: '/contact' },
]
