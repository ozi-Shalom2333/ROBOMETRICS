import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { MobileMenu } from '@/components/nav/MobileMenu'
import { SolutionsDropdown } from '@/components/nav/SolutionsDropdown'
import { Logo } from '@/components/ui/Logo'
import { navigation, site } from '@/data/site'
import { cn } from '@/lib/utils'

const displayPhone = '0703 983 3201'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 8))

  useEffect(() => {
    const closeMenu = () => setMobileOpen(false)
    window.addEventListener('popstate', closeMenu)
    return () => window.removeEventListener('popstate', closeMenu)
  }, [])

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b bg-white/90 backdrop-blur-xl transition-[box-shadow,border-color,background-color] duration-300',
          scrolled
            ? 'border-line bg-white/95 shadow-[0_10px_40px_-24px_rgb(16_24_40/0.35)]'
            : 'border-transparent',
        )}
      >
        <div className="container-page flex h-[76px] items-center gap-3">
          <Logo />

          <nav aria-label="Main navigation" className="hidden flex-1 justify-center lg:flex">
            <ul className="flex items-center">
              {navigation.map((item) =>
                item.children ? (
                  <li key={item.to}>
                    <SolutionsDropdown />
                  </li>
                ) : (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        cn(
                          'relative block rounded-lg px-3 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors xl:text-sm',
                          isActive ? 'text-navy-700' : 'text-body hover:text-navy-700',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {item.label}
                          {isActive ? (
                            <motion.span
                              layoutId="nav-active-dot"
                              className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-accent"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            />
                          ) : null}
                        </>
                      )}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <a
            href={site.contact.phoneHref}
            className="hidden items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-navy-700 transition-colors hover:border-navy-200 hover:bg-navy-50 xl:flex"
          >
            <Phone className="size-3.5 text-accent" aria-hidden="true" />
            {displayPhone}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="ml-auto grid size-11 place-items-center rounded-xl border border-line bg-white text-ink transition-colors hover:border-navy-200 hover:bg-surface hover:text-navy-700 lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
