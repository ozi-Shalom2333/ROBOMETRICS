import { QueryClient } from '@tanstack/react-query'

/**
 * Single application-wide QueryClient.
 *
 * The public site is largely static, but the store catalogue and contact
 * submission flow use TanStack Query so future CMS/API integration is a
 * drop-in change rather than a refactor.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
})
