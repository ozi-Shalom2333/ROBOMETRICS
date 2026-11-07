import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/layouts/RootLayout'
import { Home } from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import { PlaceholderPage } from '@/pages/PlaceholderPage'

const placeholders = [
  {
    path: 'about',
    title: 'About Us',
    description: 'The story, people and purpose behind RoboMetrics Academy.',
  },
  {
    path: 'careers',
    title: 'Careers',
    description: 'Join our team and help inspire the next generation of innovators.',
  },
  {
    path: 'programs',
    title: 'Our Solutions',
    description: 'Explore robotics and software development pathways for schools.',
  },
  {
    path: 'store',
    title: 'RoboMetrics Store',
    description: 'Robotics kits and learning resources for homes and classrooms.',
  },
  {
    path: 'gallery',
    title: 'Our Gallery',
    description: 'Moments, activities and experiences from the RoboMetrics Academy community.',
  },
  {
    path: 'events',
    title: 'Events',
    description: 'Workshops, showcases and events from our academy calendar.',
  },
  {
    path: 'contact',
    title: 'Contact Us',
    description: "Bring robotics and coding to your school. Let's start a conversation.",
  },
  {
    path: 'projects',
    title: 'Projects',
    description: 'Explore projects and ideas developed through our learning activities.',
  },
] as const

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      ...placeholders.map((page) => ({
        path: page.path,
        element: <PlaceholderPage title={page.title} description={page.description} />,
      })),
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])
