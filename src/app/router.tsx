import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/layouts/RootLayout'
import { AboutPage } from '@/pages/AboutPage'
import { CareersPage } from '@/pages/CareersPage'
import { ContactPage } from '@/pages/ContactPage'
import { EventsPage } from '@/pages/EventsPage'
import { GalleryPage } from '@/pages/GalleryPage'
import { Home } from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import { ProgramsPage } from '@/pages/ProgramsPage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { StorePage } from '@/pages/StorePage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'careers', element: <CareersPage /> },
      { path: 'programs', element: <ProgramsPage /> },
      { path: 'store', element: <StorePage /> },
      { path: 'gallery', element: <GalleryPage /> },
      { path: 'events', element: <EventsPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
