import { MapPin, Phone } from 'lucide-react'
import { BUSINESS_INFO, PRODUCT_CATEGORIES } from '../data/showroomData'

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: '3D Showcase', href: '#showcase-3d' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {

  return (
    <footer className="border-t border-[#C9A45C]/25 bg-[#101010] text-[#E9E1D5]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#C9A45C]/60 bg-[#1A1410]">
                <svg viewBox="0 0 32 32" className="h-6 w-6 text-[#C9A45C]" fill="none" aria-hidden="true">
                  <rect x="6" y="4" width="20" height="24" stroke="currentColor" strokeWidth="1.6" />
                  <line x1="16" y1="4" x2="16" y2="28" stroke="currentColor" strokeWidth="1.4" />
                  <circle cx="13" cy="16" r="1.3" fill="currentColor" />
                  <circle cx="19" cy="16" r="1.3" fill="currentColor" />
                </svg>
              </div>
              <div>
                <span className="font-display block text-xl font-semibold tracking-[0.14em] text-white">
                  {BUSINESS_INFO.name}
                </span>
                <span className="block text-[10px] tracking-[0.22em] text-[#C9A45C] uppercase">
                  {BUSINESS_INFO.tagline}
                </span>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#E9E1D5]/70">
              Architectural showroom in Devanahalli, Karnataka offering Wooden Doors, Laminate Doors, WPC &amp; UPVC systems, Plywood, Door Hardware, Modular Kitchens, and Interior Work.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E9E1D5]/75 transition-colors hover:text-[#C9A45C]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#products"
                    className="text-[#E9E1D5]/75 transition-colors hover:text-[#C9A45C]"
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Phone */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
              Showroom Contact
            </h3>
            <div className="mt-4 space-y-4 text-sm text-[#E9E1D5]/80">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" />
                <p className="leading-relaxed">{BUSINESS_INFO.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C9A45C]" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold tracking-wider text-white transition-colors hover:text-[#C9A45C]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#E9E1D5]/55 sm:flex-row">
          <p>&copy; {CURRENT_YEAR} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Devanahalli, Karnataka, India</p>
        </div>
      </div>
    </footer>
  )
}
