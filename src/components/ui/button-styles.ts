import { cn } from '@/lib/utils'

export type ButtonVariant =
  | 'primary'
  | 'navy'
  | 'light'
  | 'outline'
  | 'outline-light'
  | 'ghost'

export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap transition-all duration-300 ease-brand focus-visible:outline-3 focus-visible:outline-offset-3 active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white shadow-[0_14px_34px_-16px_rgb(255_106_0/0.85)] hover:-translate-y-0.5 hover:bg-accent-strong',
  navy: 'bg-navy-600 text-white shadow-[0_14px_34px_-18px_rgb(30_58_138/0.9)] hover:-translate-y-0.5 hover:bg-navy-700',
  light: 'bg-white text-navy-700 shadow-sm hover:-translate-y-0.5 hover:bg-navy-50',
  outline:
    'border border-line bg-white text-ink hover:-translate-y-0.5 hover:border-navy-200 hover:text-navy-600',
  'outline-light':
    'border border-white/30 bg-white/5 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10',
  ghost: 'text-ink hover:bg-surface',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} = {}) {
  return cn(base, variants[variant], sizes[size], className)
}
