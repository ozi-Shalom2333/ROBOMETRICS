import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { assets } from '@/lib/assets'

type LogoProps = {
  tone?: 'light' | 'dark'
  className?: string
  onNavigate?: () => void
}

export function Logo({ tone = 'light', className, onNavigate }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onNavigate}
      aria-label="RoboMetrics Academy — home"
      className={cn('group inline-flex shrink-0 items-center gap-3', className)}
    >
      <span className="grid size-12 place-items-center overflow-hidden rounded-xl border border-line bg-white shadow-sm transition-transform duration-300 group-hover:-rotate-2">
        <img
          src={assets.logoMark}
          alt=""
          width={48}
          height={47}
          className="size-11 object-contain"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.32rem] font-extrabold tracking-[-0.045em]',
            tone === 'dark' ? 'text-white' : 'text-[#1646A0]',
          )}
        >
          Robo<span className="text-accent">Metrics</span>
        </span>
        <span
          className={cn(
            'mt-1 font-display text-[0.82rem] font-semibold tracking-[0.01em] italic',
            tone === 'dark' ? 'text-white/60' : 'text-[#102D86]',
          )}
        >
          Academy
        </span>
      </span>
    </Link>
  )
}
