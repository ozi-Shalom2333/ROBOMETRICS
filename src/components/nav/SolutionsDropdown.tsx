import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Code2, Layers, Bot, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navigation } from '@/data/site'
import { cn } from '@/lib/utils'

const icons: Record<string, LucideIcon> = {
  'All Programs': Layers,
  Robotics: Bot,
  'Software Development': Code2,
}

/**
 * Desktop Solutions disclosure. Opens on hover or keyboard, supports arrow-key
 * navigation, Escape to dismiss, and closes on outside pointer interaction.
 */
export function SolutionsDropdown() {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  const solutions = navigation.find((item) => item.children)!
  const active = location.pathname.startsWith('/programs')

  useEffect(() => {
    const closeMenu = () => setOpen(false)
    window.addEventListener('popstate', closeMenu)
    return () => window.removeEventListener('popstate', closeMenu)
  }, [])

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open])

  const focusMenuItem = (index: number) => {
    const items = menuRef.current?.querySelectorAll<HTMLElement>('a[href]')
    if (!items?.length) return
    const next = (index + items.length) % items.length
    items[next]?.focus()
  }

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setOpen(true)
      requestAnimationFrame(() => focusMenuItem(0))
    }

    if (event.key === 'Escape') setOpen(false)
  }

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a[href]') ?? [])
    const index = items.indexOf(document.activeElement as HTMLElement)

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      focusMenuItem(index + 1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      focusMenuItem(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusMenuItem(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusMenuItem(items.length - 1)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      triggerRef.current?.focus()
    }
  }

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        if (!wrapperRef.current?.contains(document.activeElement)) setOpen(false)
      }}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="solutions-menu"
        onClick={() => setOpen((current) => !current)}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          'relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors xl:text-sm',
          active || open ? 'text-navy-700' : 'text-body hover:text-navy-700',
        )}
      >
        Solutions
        <ChevronDown
          aria-hidden="true"
          className={cn('size-3.5 text-muted transition-transform duration-300', open && 'rotate-180')}
        />
        {active ? (
          <motion.span
            layoutId="nav-active-dot"
            className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-accent"
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          />
        ) : null}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={menuRef}
            id="solutions-menu"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.99 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={handleMenuKeyDown}
            className="absolute top-full left-0 z-50 mt-3 w-80 origin-top-left rounded-2xl border border-line bg-white p-2.5 shadow-[0_28px_70px_-28px_rgb(16_24_40/0.4)]"
          >
            <p className="px-3 pt-2 pb-2 text-[10px] font-bold tracking-[0.18em] text-muted uppercase">
              Explore programs
            </p>

            {solutions.children?.map((child) => {
              const Icon = icons[child.label] ?? ArrowUpRight
              const itemActive =
                location.pathname + location.hash === child.to ||
                (child.to === '/programs' && location.pathname === '/programs' && !location.hash)

              return (
                <Link
                  key={child.to}
                  to={child.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'group/item flex items-center gap-3 rounded-xl px-3 py-3 transition-colors',
                    itemActive ? 'bg-navy-50' : 'hover:bg-surface',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-9 shrink-0 place-items-center rounded-lg transition-colors',
                      itemActive
                        ? 'bg-accent text-white'
                        : 'bg-surface text-navy-600 group-hover/item:bg-accent-soft group-hover/item:text-accent',
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ink">{child.label}</span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {child.label === 'All Programs'
                        ? 'See every learning pathway'
                        : 'Hands-on, project-led learning'}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted transition-transform duration-200 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-accent"
                  />
                </Link>
              )
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
