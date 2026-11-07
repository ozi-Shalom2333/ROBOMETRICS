import { Link } from 'react-router-dom'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function NotFound() {
  usePageMeta({
    title: 'Page not found — RoboMetrics Academy',
    description: 'The page you are looking for may have moved. Return to the RoboMetrics Academy home page.',
  })

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">404</p>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-muted">
        The page you are looking for may have moved. Return to the academy home page to continue
        exploring.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center rounded-lg bg-navy-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-700"
      >
        Back to home
      </Link>
    </div>
  )
}
