import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BUSINESS_INFO } from '../data/showroomData'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C9A45C]/25 bg-[#101010]/88 py-3 backdrop-blur-xl shadow-2xl'
          : 'border-b border-white/10 bg-[#101010]/50 py-4 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Emblem & Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Sri Ram Traders Home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#C9A45C]/60 bg-[#1A1410] transition-colors group-hover:border-[#C9A45C]">
            <svg viewBox="0 0 32 32" className="h-6 w-6 text-[#C9A45C]" fill="none" aria-hidden="true">
              <rect x="6" y="4" width="20" height="24" stroke="currentColor" strokeWidth="1.6" />
              <line x1="16" y1="4" x2="16" y2="28" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="13" cy="16" r="1.3" fill="currentColor" />
              <circle cx="19" cy="16" r="1.3" fill="currentColor" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="font-display block text-lg font-semibold tracking-[0.14em] text-white sm:text-xl">
              SRI RAM TRADERS
            </span>
            <span className="block text-[10px] tracking-[0.22em] text-[#C9A45C] uppercase">
              Devanahalli Showroom
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium tracking-wide text-[#E9E1D5]/90 transition-colors hover:text-[#C9A45C] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#C9A45C] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-sm border border-[#C9A45C] bg-[#C9A45C] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#101010] uppercase transition-all duration-300 hover:bg-[#DFC07F] hover:shadow-[0_0_24px_rgba(201,164,92,0.35)] sm:inline-flex"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C9A45C]/40 bg-[#181411] text-[#E9E1D5] transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#C9A45C]/20 bg-[#101010]/98 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col px-6 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 py-3.5 text-base font-medium tracking-wide text-[#E9E1D5] transition-colors hover:text-[#C9A45C]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-sm bg-[#C9A45C] px-5 py-3 text-xs font-semibold tracking-[0.15em] text-[#101010] uppercase"
                >
                  Get in Touch
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C9A45C]/40 px-5 py-3 text-xs font-medium tracking-wider text-[#E9E1D5]"
                >
                  <Phone className="h-4 w-4 text-[#C9A45C]" />
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
