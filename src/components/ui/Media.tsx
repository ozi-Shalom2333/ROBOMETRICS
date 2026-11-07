import { Bot } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

type MediaProps = {
  src: string
  alt: string
  className?: string
  wrapperClassName?: string
  priority?: boolean
  sizes?: string
}

/**
 * Image wrapper with a branded fallback. If an asset is ever missing, the
 * layout keeps its shape and shows a navy/orange placeholder instead of a
 * broken image icon.
 */
export function Media({
  src,
  alt,
  className,
  wrapperClassName,
  priority = false,
  sizes,
}: MediaProps) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={cn('relative overflow-hidden bg-navy-900', wrapperClassName)}>
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_25%_20%,#1e3a8a_0%,#0a1430_65%)] p-6 text-center">
          <Bot className="size-8 text-accent" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-[0.16em] text-white/60 uppercase">
            RoboMetrics Academy
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailed(true)}
          className={cn('h-full w-full object-cover', className)}
        />
      )}
    </div>
  )
}
