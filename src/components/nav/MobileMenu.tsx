import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MapPin, Phone, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { navigation, site } from '@/data/site'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useScrollLock } from '@/hooks/useScrollLock'
import { cn } from '@/lib/utils'

type MobileMenuProps = {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const [solutionsOpen, setSolutionsOpen] = useState(false)

  const handleClose = () => {
    setSolutionsOpen(false)
    onClose()
  }

  useScrollLock(open)
  useFocusTrap(open, panelRef, handleClose)

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            tabIndex={-1}
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col bg-white"
          >
            <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-line px-5 sm:px-6">
              <Logo onNavigate={handleClose} />
              <button
                type="button"
                data-autofocus
                onClick={handleClose}
                aria-label="Close menu"
                className="grid size-11 place-items-center rounded-xl border border-line bg-white text-ink transition-colors hover:border-navy-200 hover:bg-surface hover:text-navy-700"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
              <nav aria-label="Mobile navigation">
                <ul className="divide-y divide-line">
                  {navigation.map((item, index) => {
                    const hasChildren = Boolean(item.children)

                    return (
                      <li key={item.to}>
                        <div className="flex items-center gap-2">
                          <NavLink
                            to={item.to}
                            end={item.to === '/'}
                            onClick={handleClose}
                            className={({ isActive }) =>
                              cn(
                                'group flex flex-1 items-center gap-4 py-4 text-lg font-semibold transition-colors',
                                isActive ? 'text-navy-700' : 'text-ink hover:text-navy-700',
                              )
                            }
                          >
                            {({ isActive }) => (
                              <>
                                <span
                                  className={cn(
                                    'w-6 text-[11px] font-bold tracking-[0.08em] tabular-nums',
                                    isActive ? 'text-accent' : 'text-muted/60',
                                  )}
                                >
                                  {String(index + 1).padStart(2, '0')}
                                </span>
                                <span className="flex-1">{item.label}</span>
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className={cn(
                                    'size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
                                    isActive ? 'text-accent' : 'text-muted',
                                  )}
                                />
                              </>
                            )}
                          </NavLink>

                          {hasChildren ? (
                            <button
                              type="button"
                              aria-expanded={solutionsOpen}
                              aria-controls="mobile-solutions"
                              onClick={() => setSolutionsOpen((current) => !current)}
                              className="grid size-10 shrink-0 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-navy-200 hover:text-navy-700"
                            >
                              <span className="sr-only">
                                {solutionsOpen ? 'Hide solutions' : 'Show solutions'}
                              </span>
                              <ChevronDown
                                aria-hidden="true"
                                className={cn(
                                  'size-4 transition-transform duration-300',
                                  solutionsOpen && 'rotate-180',
                                )}
                              />
                            </button>
                          ) : null}
                        </div>

                        {hasChildren ? (
                          <AnimatePresence initial={false}>
                            {solutionsOpen ? (
                              <motion.div
                                id="mobile-solutions"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <ul className="mb-3 ml-10 space-y-1 border-l border-line pl-4">
                                  {item.children?.map((child) => (
                                    <li key={child.to}>
                                      <NavLink
                                        to={child.to}
                                        onClick={handleClose}
                                        className={({ isActive }) =>
                                          cn(
                                            'flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                                            isActive
                                              ? 'bg-navy-50 text-navy-700'
                                              : 'text-body hover:bg-surface hover:text-navy-700',
                                          )
                                        }
                                      >
                                        {child.label}
                                        <ArrowRight className="size-3.5 text-muted" aria-hidden="true" />
                                      </NavLink>
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        ) : null}
                      </li>
                    )
                  })}
                </ul>
              </nav>
            </div>

            <div className="shrink-0 space-y-3 border-t border-line bg-surface px-5 py-5 sm:px-6">
              <a
                href={`mailto:${site.contact.email}`}
                className="flex items-center gap-3 text-sm font-medium text-body transition-colors hover:text-navy-700"
              >
                <span className="grid size-9 place-items-center rounded-lg bg-white text-accent shadow-sm">
                  <Mail className="size-4" aria-hidden="true" />
                </span>
                {site.contact.email}
              </a>
              <a
                href={site.contact.phoneHref}
                className="flex items-center gap-3 text-sm font-medium text-body transition-colors hover:text-navy-700"
              >
                <span className="grid size-9 place-items-center rounded-lg bg-white text-accent shadow-sm">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                {site.contact.phone}
              </a>
              <p className="flex items-center gap-3 text-sm font-medium text-muted">
                <span className="grid size-9 place-items-center rounded-lg bg-white text-accent shadow-sm">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                {site.contact.location}
              </p>

              <NavLink
                to="/contact"
                onClick={handleClose}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-16px_rgb(255_106_0/0.85)] transition-colors hover:bg-accent-strong"
              >
                Start a conversation
                <ArrowRight className="size-4" aria-hidden="true" />
              </NavLink>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
