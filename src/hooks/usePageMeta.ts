import { useEffect } from 'react'

type PageMeta = {
  title: string
  description?: string
}

function setMetaContent(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector)
  if (element) element.content = content
}

/**
 * Keeps the document title and social/search metadata in sync with the route.
 * Pages call this once with the content they render.
 */
export function usePageMeta({ title, description }: PageMeta) {
  useEffect(() => {
    document.title = title
    setMetaContent('meta[property="og:title"]', title)

    if (description) {
      setMetaContent('meta[name="description"]', description)
      setMetaContent('meta[property="og:description"]', description)
    }
  }, [title, description])
}
