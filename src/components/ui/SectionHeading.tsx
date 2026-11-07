import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
  headingId?: string
}

/**
 * The academy's recurring section header: orange eyebrow, display heading,
 * short accent rule and optional lede.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'light',
  className,
  headingId,
}: SectionHeadingProps) {
  const centered = align === 'center'
  const dark = tone === 'dark'

  return (
    <div className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">{eyebrow}</p>
      ) : null}

      <h2
        id={headingId}
        className={cn(
          'mt-3 text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]',
          dark ? 'text-white' : 'text-navy-600',
        )}
      >
        {title}
      </h2>

      <span
        aria-hidden="true"
        className={cn('mt-5 block h-1 w-14 rounded-full bg-accent', centered && 'mx-auto')}
      />

      {description ? (
        <p
          className={cn(
            'mt-5 text-base leading-relaxed sm:text-lg',
            dark ? 'text-white/75' : 'text-muted',
            centered && 'mx-auto',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
