import {
  Bot,
  CalendarDays,
  Code2,
  Cpu,
  Eye,
  GraduationCap,
  Laptop,
  Layers,
  Lightbulb,
  Puzzle,
  Sparkles,
  Target,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { assets } from '@/lib/assets'

/* ── About Page Data ──────────────────────────────────────────────────────── */

export type PurposeItem = {
  title: string
  description: string
  icon: LucideIcon
}

export const purposeItems: ReadonlyArray<PurposeItem> = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To inspire and empower young minds through practical robotics and software development education — making learning engaging, encouraging creative thinking, and equipping learners with useful skills to turn their ideas into reality.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'To become a leading learning community where young innovators are inspired to explore technology, develop their abilities, and create meaningful solutions that contribute positively to the future.',
  },
]

export const leaderProfile = {
  name: 'Ogunbanwo Gideon Adeola',
  initials: 'OG',
  role: 'Team Leader — RoboMetrics Academy',
  summary: [
    'Ogunbanwo Gideon Adeola leads the RoboMetrics Academy team in its commitment to promoting robotics and software development through practical learning, creativity, and teamwork.',
    'Having trained over 1,000 students and teachers across Lagos State, he works closely with the core team and partner schools to build learning environments where curiosity is encouraged and innovation can thrive.',
  ],
  highlights: [
    { value: '1,000+', label: 'Students & teachers trained' },
    { value: '30+', label: 'Partner schools reached' },
  ],
}

export type TeamMember = {
  name: string
  initials: string
  role: string
  focus: 'Software' | 'Robotics'
  links: ReadonlyArray<{
    label: string
    href: string
    kind: 'website' | 'instagram' | 'x' | 'tiktok' | 'whatsapp'
  }>
}

export const coreTeam: ReadonlyArray<TeamMember> = [
  {
    name: 'Michael David',
    initials: 'MD',
    role: 'Chief Technology Officer & Software Developer',
    focus: 'Software',
    links: [
      { label: 'Portfolio Website', href: 'https://davidson-michael.netlify.app', kind: 'website' },
      { label: 'Instagram', href: 'https://www.instagram.com/davidson88874/', kind: 'instagram' },
      { label: 'X (Twitter)', href: 'https://x.com/MichaelDave8888/', kind: 'x' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@michaeldavidson66', kind: 'tiktok' },
      { label: 'WhatsApp', href: 'https://wa.me/2349040183608', kind: 'whatsapp' },
    ],
  },
  {
    name: 'Nwosu Favour',
    initials: 'NF',
    role: 'Robotics Enthusiast & Facilitator',
    focus: 'Robotics',
    links: [
      { label: 'TikTok', href: 'https://www.tiktok.com/@favournwosu761', kind: 'tiktok' },
      { label: 'WhatsApp', href: 'https://wa.me/2347089392408', kind: 'whatsapp' },
    ],
  },
  {
    name: 'Olanrewaju Muktar',
    initials: 'OM',
    role: 'Technology Officer & Software Developer',
    focus: 'Software',
    links: [{ label: 'WhatsApp', href: 'https://wa.me/2348032531084', kind: 'whatsapp' }],
  },
  {
    name: 'Rufai Abdulbasit',
    initials: 'RA',
    role: 'Chief Robotics Enthusiast',
    focus: 'Robotics',
    links: [
      { label: 'TikTok', href: 'https://www.tiktok.com/@rufaineymar', kind: 'tiktok' },
      { label: 'WhatsApp', href: 'https://wa.me/2348105981772', kind: 'whatsapp' },
    ],
  },
]

/* ── Programs / Solutions Page Data ──────────────────────────────────────── */

export type ProgramDetail = {
  id: string
  badge: string
  title: string
  subtitle: string
  paragraphs: ReadonlyArray<string>
  outcomes: ReadonlyArray<string>
  image: string
  imageAlt: string
  icon: LucideIcon
}

export const programDetails: ReadonlyArray<ProgramDetail> = [
  {
    id: 'robotics',
    badge: 'Program 01 · Hardware & Automation',
    title: 'Robotics',
    subtitle: 'Design, assemble, and program intelligent machines through project-based learning.',
    paragraphs: [
      'Robotics is an exciting learning area that combines creativity, logical thinking, and practical problem-solving. Learners explore how robots are designed, wired, and programmed to sense and respond to the world around them.',
      'Through guided, project-based activities, students experiment with sensors, motors, and block-to-text programming while working together on real mechanical challenges.',
    ],
    outcomes: [
      'Introduction to robotics concepts, sensors, and actuators',
      'Hands-on robot assembly and line-following challenges',
      'Creative thinking, prototyping, and engineering iteration',
      'Teamwork, presentation skills, and real-world problem-solving',
    ],
    image: assets.pageMedia.roboticsDetail,
    imageAlt: 'Learners building and programming a robot during a RoboMetrics workshop',
    icon: Bot,
  },
  {
    id: 'software',
    badge: 'Program 02 · Coding & Digital Products',
    title: 'Software Development',
    subtitle: 'Turn ideas into interactive websites, applications, and useful digital tools.',
    paragraphs: [
      'Software development helps learners understand how the websites, applications, and digital products they use every day are designed and engineered from the ground up.',
      'Students build strong computational thinking habits as they explore programming fundamentals, user interface logic, and structured project development.',
    ],
    outcomes: [
      'Introduction to programming logic and algorithmic thinking',
      'Responsive website design and interactive web fundamentals',
      'Guided software project planning and debugging workflows',
      'Logical problem-solving and creative digital expression',
    ],
    image: assets.pageMedia.softwareDetail,
    imageAlt: 'Student learning coding and software development at RoboMetrics Academy',
    icon: Code2,
  },
]

export type LearningBenefit = {
  title: string
  description: string
  icon: LucideIcon
}

export const learningBenefits: ReadonlyArray<LearningBenefit> = [
  {
    icon: Lightbulb,
    title: 'Creativity',
    description:
      'Encouraging learners to generate original ideas and explore new technological possibilities.',
  },
  {
    icon: Puzzle,
    title: 'Problem-Solving',
    description:
      'Developing the confidence to break down complex challenges and engineer practical solutions.',
  },
  {
    icon: Users,
    title: 'Teamwork',
    description:
      'Learning to collaborate, communicate clearly, and build stronger projects together.',
  },
  {
    icon: Wrench,
    title: 'Practical Skills',
    description:
      'Applying classroom concepts directly through hands-on building, testing, and coding.',
  },
]

/* ── Careers Page Data ────────────────────────────────────────────────────── */

export const careerPaths = [
  {
    id: 'robotics-track',
    badge: 'Track 01',
    title: 'Robotics & Automation',
    description:
      'Explore the world of robots, embedded sensors, and intelligent machines. Build foundations that lead to careers in robotics engineering, mechatronics, automation, and technical mentoring.',
    highlights: ['Robot design & prototyping', 'Sensor & motor control', 'STEM workshop facilitation'],
    to: '/programs#robotics',
    linkLabel: 'Explore Robotics Program',
    icon: Bot,
  },
  {
    id: 'software-track',
    badge: 'Track 02',
    title: 'Software Development',
    description:
      'Discover how modern websites, mobile apps, and software systems are built. Develop capabilities across web engineering, application design, and technical instruction.',
    highlights: ['Web & app development', 'Problem-solving with code', 'Peer coding mentorship'],
    to: '/programs#software',
    linkLabel: 'Explore Software Program',
    icon: Code2,
  },
] as const

export const careerSteps = [
  {
    number: '01',
    title: 'Discover Your Interest',
    description:
      'Explore robotics and software development through hands-on sessions to uncover which discipline excites you most.',
  },
  {
    number: '02',
    title: 'Develop Your Skills',
    description:
      'Learn foundational concepts, practice consistently with real tools, and sharpen your problem-solving habits.',
  },
  {
    number: '03',
    title: 'Create & Contribute',
    description:
      'Apply what you have learned to real projects, document your progress, and grow with the RoboMetrics community.',
  },
] as const

/* ── Store Page Data ──────────────────────────────────────────────────────── */

export type StoreCategory = 'All' | 'Robotics Kits' | 'Electronics' | 'Computing'

export type StoreProduct = {
  id: string
  name: string
  category: Exclude<StoreCategory, 'All'>
  level: string
  description: string
  highlights: ReadonlyArray<string>
  icon: LucideIcon
}

export const storeCategories: ReadonlyArray<StoreCategory> = [
  'All',
  'Robotics Kits',
  'Electronics',
  'Computing',
]

export const storeProducts: ReadonlyArray<StoreProduct> = [
  {
    id: 'mbot-1',
    name: 'Makeblock mBot 1',
    category: 'Robotics Kits',
    level: 'Beginner · Ages 8+',
    description:
      'A beginner-friendly programmable robot kit designed for exploring robotics assembly, block coding, and foundational sensor logic.',
    highlights: ['Graphical & Arduino coding', 'Ultrasonic & line-follower sensors', 'Classroom ready'],
    icon: Bot,
  },
  {
    id: 'mbot-2',
    name: 'Makeblock mBot 2',
    category: 'Robotics Kits',
    level: 'Intermediate · Ages 10+',
    description:
      'An advanced programmable robot powered by CyberPi for interactive robotics, data science, IoT, and Python coding activities.',
    highlights: ['CyberPi & Wi-Fi enabled', 'Block & Python programming', 'Precision encoder motors'],
    icon: Sparkles,
  },
  {
    id: 'spike-prime',
    name: 'LEGO SPIKE Prime',
    category: 'Robotics Kits',
    level: 'All Levels · Ages 10+',
    description:
      'A versatile LEGO Education robotics kit combining colourful building elements, programmable hub, and intuitive coding for creative engineering.',
    highlights: ['Multi-port programmable hub', 'Scratch & Python support', 'Competition-grade build'],
    icon: Layers,
  },
  {
    id: 'zmrobo',
    name: 'ZMROBO Construction Kits',
    category: 'Robotics Kits',
    level: 'Beginner–Intermediate',
    description:
      'Creative robotics construction kits built for assembling multiple robot models, mechanisms, and structured programming exercises.',
    highlights: ['Modular structural pieces', 'Multi-model instructions', 'Ideal for school clubs'],
    icon: Wrench,
  },
  {
    id: 'ev3',
    name: 'LEGO Mindstorms EV3',
    category: 'Robotics Kits',
    level: 'Advanced · Ages 10+',
    description:
      'A classic programmable LEGO robotics platform for building, testing, and experimenting with autonomous robot mechanisms.',
    highlights: ['Programmable EV3 brick', 'Interactive servo motors', 'Autonomous challenge ready'],
    icon: Cpu,
  },
  {
    id: 'arduino',
    name: 'Arduino Starter Kits',
    category: 'Electronics',
    level: 'Hands-on Prototyping',
    description:
      'Microcontroller development kits and electronic components for building circuits, automated gadgets, and programmable hardware projects.',
    highlights: ['Uno-compatible controller', 'LEDs, sensors & breadboard', 'C/C++ & hardware fundamentals'],
    icon: Cpu,
  },
  {
    id: 'laptops',
    name: 'Learning Laptops',
    category: 'Computing',
    level: 'Coding & Productivity',
    description:
      'Reliable laptops curated for programming, robotics software suites, web development, and everyday student or educator productivity.',
    highlights: ['Ready for mBlock, VS Code & Python', 'Classroom & lab durable', 'Educator bundles available'],
    icon: Laptop,
  },
]

/* ── Gallery Page Data ────────────────────────────────────────────────────── */

export type GalleryCategory = 'All' | 'Robotics' | 'Coding' | 'Workshops'

export type GalleryPhoto = {
  id: string
  title: string
  category: Exclude<GalleryCategory, 'All'>
  description: string
  image: string
  imageAlt: string
}

export const galleryCategories: ReadonlyArray<GalleryCategory> = [
  'All',
  'Robotics',
  'Coding',
  'Workshops',
]

export const galleryPhotos: ReadonlyArray<GalleryPhoto> = [
  {
    id: 'g-1',
    title: 'Robotics Kit Testing',
    category: 'Robotics',
    description: 'Students calibrating and testing an mBot robot during a guided lab session.',
    image: assets.workshops.robotDemo,
    imageAlt: 'Students gathered around a lab table testing a glowing mBot robot',
  },
  {
    id: 'g-2',
    title: 'Line-Follower Challenge',
    category: 'Coding',
    description: 'Learners programming block logic on laptops alongside a physical track mat.',
    image: assets.workshops.lineFollower,
    imageAlt: 'Students writing block code on laptops beside a robotics line-follower track',
  },
  {
    id: 'g-3',
    title: 'Mentor-Led Robotics Lab',
    category: 'Workshops',
    description: 'Facilitators guiding students through mBot 2 hardware and software setup.',
    image: assets.workshops.mentorKit,
    imageAlt: 'RoboMetrics facilitator mentoring students with laptops and an mBot2 kit',
  },
  {
    id: 'g-4',
    title: 'School Classroom Outreach',
    category: 'Workshops',
    description: 'Full-class interactive introduction to robotics and engineering concepts.',
    image: assets.workshops.classroomSession,
    imageAlt: 'Facilitators addressing a classroom of Lagos secondary school students',
  },
  {
    id: 'g-5',
    title: 'Peer Collaboration',
    category: 'Coding',
    description: 'Teams collaborating closely around laptops to debug and refine their code.',
    image: assets.workshops.groupLaptop,
    imageAlt: 'Students collaborating together over a laptop during a practical session',
  },
  {
    id: 'g-6',
    title: 'Interactive Discussion',
    category: 'Workshops',
    description: 'Students sharing ideas and asking questions during a live workshop briefing.',
    image: assets.workshops.facilitatorTalk,
    imageAlt: 'Instructor explaining robotics principles to an engaged group of learners',
  },
  {
    id: 'g-7',
    title: 'Practical Lab Overview',
    category: 'Robotics',
    description: 'Learners taking notes and testing hardware side by side in the science lab.',
    image: assets.workshops.labOverview,
    imageAlt: 'Students working with laptops and robotics kits across lab benches',
  },
  {
    id: 'g-8',
    title: 'Software Development Track',
    category: 'Coding',
    description: 'Exploring web development and digital problem-solving through code.',
    image: assets.programs.software,
    imageAlt: 'Students learning software development at RoboMetrics Academy',
  },
  {
    id: 'g-9',
    title: 'Community Learning Moments',
    category: 'Workshops',
    description: 'Bringing schools, educators, and young innovators together across Lagos.',
    image: assets.intro,
    imageAlt: 'RoboMetrics learners and facilitators at an academy workshop',
  },
]

/* ── Events Page Data ─────────────────────────────────────────────────────── */

export const eventTracks = [
  {
    badge: 'School Outreach',
    title: 'Robotics Activities & Labs',
    schedule: 'Bookable per school term',
    description:
      'Hands-on robotics workshops hosted at partner schools where students assemble, wire, and program robots in collaborative teams.',
    image: assets.workshops.robotDemo,
    imageAlt: 'Students testing a robot during a school workshop',
    icon: Bot,
  },
  {
    badge: 'Coding & Demos',
    title: 'Software Development Sessions',
    schedule: 'Scheduled by cohort',
    description:
      'Interactive coding workshops and project demonstrations where learners build websites, explore programming logic, and present their work.',
    image: assets.workshops.lineFollower,
    imageAlt: 'Students coding on laptops during a workshop',
    icon: Code2,
  },
  {
    badge: 'Community Showcase',
    title: 'Special Academy Events',
    schedule: 'Upcoming dates announced via contact',
    description:
      'Special showcases, school exhibitions, and District V STEM events celebrating student creativity, teamwork, and practical achievement.',
    image: assets.workshops.classroomSession,
    imageAlt: 'Students gathered at a RoboMetrics Academy event',
    icon: CalendarDays,
  },
] as const

export const eventHighlights = [
  {
    icon: Bot,
    title: 'Robotics Experiences',
    description:
      'Guided sessions that give learners hands-on time with real kits to test mechanisms and solve challenges.',
  },
  {
    icon: Laptop,
    title: 'Software Demonstrations',
    description:
      'Opportunities to share coding projects, demonstrate applications, and learn directly from peers and mentors.',
  },
  {
    icon: GraduationCap,
    title: 'Community & Educator Impact',
    description:
      'Activities built for both students and teachers to foster lasting STEM confidence across schools.',
  },
] as const

/* ── Projects Page Data ───────────────────────────────────────────────────── */

export type ProjectCategory = 'All' | 'Robotics' | 'Software' | 'Innovation'

export type StudentProject = {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  summary: string
  tools: ReadonlyArray<string>
  outcome: string
  image: string
  imageAlt: string
}

export const projectCategories: ReadonlyArray<ProjectCategory> = [
  'All',
  'Robotics',
  'Software',
  'Innovation',
]

export const studentProjects: ReadonlyArray<StudentProject> = [
  {
    id: 'p-line-follower',
    title: 'Autonomous Line-Follower Robot',
    category: 'Robotics',
    summary:
      'Students assemble and calibrate infrared sensors on programmable robots to navigate custom curved tracks autonomously.',
    tools: ['mBot / mBot 2', 'Block & Python Logic', 'IR Line Sensors'],
    outcome: 'Teaches sensor feedback loops and iterative calibration.',
    image: assets.workshops.lineFollower,
    imageAlt: 'Students testing a line-follower robot program on a track',
  },
  {
    id: 'p-obstacle-bot',
    title: 'Obstacle-Avoiding Rover',
    category: 'Robotics',
    summary:
      'Learners program ultrasonic distance sensing so their wheeled robot detects barriers and selects safe alternate routes.',
    tools: ['Ultrasonic Sensor', 'Motor Control', 'Conditional Loops'],
    outcome: 'Introduces real-time decision logic in physical systems.',
    image: assets.workshops.robotDemo,
    imageAlt: 'Students observing an obstacle-avoiding robot during testing',
  },
  {
    id: 'p-student-web',
    title: 'Interactive Student Websites',
    category: 'Software',
    summary:
      'Young developers design and code structured multi-section websites showcasing topics they care about using clean web fundamentals.',
    tools: ['HTML & CSS', 'Responsive Layout', 'Web Design'],
    outcome: 'Builds digital confidence and structured problem-solving.',
    image: assets.programs.software,
    imageAlt: 'Students building web software projects on laptops',
  },
  {
    id: 'p-team-prototype',
    title: 'Collaborative STEM Prototypes',
    category: 'Innovation',
    summary:
      'Cross-functional student teams brainstorm everyday school or community challenges and prototype technology-driven solutions.',
    tools: ['Team Design', 'Rapid Prototyping', 'Live Demo'],
    outcome: 'Connects technical skills with communication and teamwork.',
    image: assets.projects.innovation,
    imageAlt: 'Students collaborating on an innovation prototype',
  },
  {
    id: 'p-classroom-coding',
    title: 'Interactive Coding Exercises',
    category: 'Software',
    summary:
      'Guided coding challenges where learners turn logic puzzles into working scripts, animations, and classroom mini-apps.',
    tools: ['Programming Fundamentals', 'Debugging', 'Peer Review'],
    outcome: 'Strengthens computational thinking step by step.',
    image: assets.workshops.groupLaptop,
    imageAlt: 'Learners working together on coding exercises on a laptop',
  },
  {
    id: 'p-district-showcase',
    title: 'District V School Showcase',
    category: 'Innovation',
    summary:
      'Students across Lagos State Education District V present working robotics builds and software ideas to peers and educators.',
    tools: ['Hardware + Code', 'Public Presentation', 'Teamwork'],
    outcome: 'Builds pride and exposure across 30+ participating schools.',
    image: assets.workshops.classroomSession,
    imageAlt: 'Students presenting and learning during a District V school session',
  },
]
