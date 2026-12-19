import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, DoorOpen, MapPin, Phone } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { BUSINESS_INFO, SHOWROOM_IMAGES } from '../data/showroomData'

const HeroDoor3D = lazy(() =>
  import('./HeroDoor3D').then((m) => ({ default: m.HeroDoor3D })),
)

export function HeroSection() {
  const [doorsOpen, setDoorsOpen] = useState(false)

  // Smoothly open the 3D wooden showroom entrance shortly after page load
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDoorsOpen(true)
    }, 550)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#101010] pt-20"
    >
      {/* Actual SRI RAM TRADERS Outside Storefront Photograph — Clearly Visible & Recognizable */}
      <div className="absolute inset-0 z-0">
        <img
          src={SHOWROOM_IMAGES.storefrontExterior}
          alt="Sri Ram Traders real storefront exterior in Devanahalli, Karnataka showing Wood, Plywoods, Doors & Hardware signage"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[58%_38%] sm:object-center scale-[1.01]"
        />
        {/* Balanced architectural scrim: preserves storefront signage visibility while ensuring high text contrast on the left */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(16,16,16,0.92) 0%, rgba(16,16,16,0.72) 42%, rgba(16,16,16,0.28) 76%, rgba(16,16,16,0.42) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,16,16,0.68) 0%, rgba(16,16,16,0.08) 32%, rgba(16,16,16,0.18) 75%, rgba(16,16,16,0.92) 100%)',
          }}
        />
      </div>

      {/* 3D Animated Wooden Door Entrance Overlay (Lazy-Loaded) */}
      <Suspense fallback={null}>
        <HeroDoor3D isOpen={doorsOpen} onToggleOpen={() => setDoorsOpen((prev) => !prev)} />
      </Suspense>

      {/* Foreground Hero Content */}
      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="pointer-events-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#C9A45C]/45 bg-[#101010]/75 px-4 py-1.5 backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-[#C9A45C]" />
            <span className="text-[11px] font-medium tracking-[0.2em] text-[#E9E1D5] uppercase">
              BB Road, Devanahalli, Karnataka
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="mb-3 text-xs font-semibold tracking-[0.28em] text-[#C9A45C] uppercase sm:text-sm"
          >
            {BUSINESS_INFO.name} &mdash; Architectural Showroom
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16 }}
            className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Transform Your Space with{' '}
            <span className="text-[#C9A45C] italic font-medium">Timeless Elegance.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#E9E1D5]/90 sm:text-lg"
          >
            Premium Doors, Frames, Plywood, Hardware &amp; Interior Solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#products"
              className="group inline-flex items-center gap-3 rounded-sm bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#101010] uppercase transition-all duration-300 hover:bg-[#DFC07F] hover:shadow-[0_10px_30px_rgba(201,164,92,0.35)]"
            >
              Explore Our Collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-sm border border-[#E9E1D5]/40 bg-[#101010]/70 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md transition-all duration-300 hover:border-[#C9A45C] hover:text-[#C9A45C]"
            >
              Contact Us
            </a>
          </motion.div>

          {/* Verified Showroom Trust Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-xs text-[#E9E1D5]/80"
          >
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#C9A45C]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C9A45C]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <span className="hidden h-3 w-[1px] bg-white/20 sm:inline-block" />
            <span>
              Google Rating: <strong className="text-[#C9A45C]">{BUSINESS_INFO.googleRating}</strong> ({BUSINESS_INFO.totalReviews} Reviews)
            </span>
          </motion.div>
        </div>
      </div>

      {/* Interactive 3D Door Control + Scroll Hint */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#about"
          className="pointer-events-auto inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-[#E9E1D5]/75 uppercase transition-colors hover:text-[#C9A45C]"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#C9A45C]" />
          <span>Scroll to Explore</span>
        </a>

        <button
          type="button"
          onClick={() => setDoorsOpen((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/45 bg-[#101010]/80 px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-[#E9E1D5] uppercase backdrop-blur-md transition-all hover:border-[#C9A45C] hover:text-[#C9A45C]"
        >
          <DoorOpen className="h-3.5 w-3.5 text-[#C9A45C]" />
          <span>{doorsOpen ? 'Close 3D Entrance' : 'Open 3D Entrance'}</span>
        </button>
      </div>
    </section>
  )
}
