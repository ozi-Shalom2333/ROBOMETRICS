import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

/** Consistent page gutter and max width for every section. */
export function Container({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cn('container-page', className)} {...props} />
}
