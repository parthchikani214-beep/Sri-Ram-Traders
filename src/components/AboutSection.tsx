import { motion } from 'framer-motion'
import { Award, CheckCircle2, MapPin } from 'lucide-react'
import { BUSINESS_INFO, SHOWROOM_IMAGES } from '../data/showroomData'

const ABOUT_PILLARS = [
  'Expansive Devanahalli showroom displaying Wooden, Laminate & WPC Doors',
  'Dedicated Hardware & Fittings display wall with brass, steel & modern finishes',
  'Precision Timber Frames, UPVC Fenestration, Plywood & Modular Kitchen guidance',
]

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#E9E1D5] py-20 text-[#1E1A17] sm:py-28"
    >
      {/* Subtle Architectural Grid Accent */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#38251B 1px, transparent 1px), linear-gradient(90deg, #38251B 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Authentic Store Photographs Collage */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-sm border border-[#38251B]/20 bg-[#101010] shadow-2xl">
              <img
                src={SHOWROOM_IMAGES.storefrontExterior}
                alt="Sri Ram Traders exterior showroom on BB Road, Devanahalli"
                loading="lazy"
                decoding="async"
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="border-t border-[#C9A45C]/30 bg-[#101010] px-5 py-3.5 text-xs text-[#E9E1D5]">
                <span className="font-semibold tracking-[0.16em] text-[#C9A45C] uppercase">
                  Showroom Exterior
                </span>
                <span className="mx-2 text-white/30">|</span>
                <span>BB Road, Opposite to Nideesh Honda, Devanahalli</span>
              </div>
            </div>

            {/* Overlapping Secondary Real Interior Showroom Cards */}
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-sm border border-[#38251B]/20 bg-[#101010] shadow-lg">
                <img
                  src={SHOWROOM_IMAGES.doorShowroomAisle}
                  alt="Sri Ram Traders interior wooden and laminate door display aisle"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <p className="bg-[#181310] px-3 py-2 text-[11px] font-medium tracking-wider text-[#E9E1D5]/90 uppercase">
                  Door Display Gallery
                </p>
              </div>
              <div className="overflow-hidden rounded-sm border border-[#38251B]/20 bg-[#101010] shadow-lg">
                <img
                  src={SHOWROOM_IMAGES.hardwareDisplayWall}
                  alt="Sri Ram Traders door hardware, handles, locks and fittings display wall"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <p className="bg-[#181310] px-3 py-2 text-[11px] font-medium tracking-wider text-[#E9E1D5]/90 uppercase">
                  Hardware Studio Wall
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Story */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#38251B] uppercase">
              <span className="h-[1px] w-8 bg-[#C9A45C]" />
              <span>About Our Showroom</span>
            </div>

            <h2 className="font-display text-4xl font-semibold leading-[1.1] text-[#101010] sm:text-5xl">
              Welcome to Sri Ram Traders
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#38251B]/90 sm:text-lg">
              Located on BB Road in Devanahalli, Karnataka, <strong className="font-semibold text-[#101010]">SRI RAM TRADERS</strong> is a premier architectural materials destination for quality doors, wooden frames, plywood, door hardware, windows, and complete interior solutions.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#38251B]/85">
              Designed as a spacious, walk-through showroom, our store brings together full-scale door displays, carved timber craftsmanship, and curated architectural hardware so homeowners, builders, and interior designers can experience materials in person before choosing for their spaces.
            </p>

            <ul className="mt-8 space-y-3.5 border-y border-[#38251B]/15 py-6">
              {ABOUT_PILLARS.map((pillar) => (
                <li key={pillar} className="flex items-start gap-3 text-sm font-medium text-[#1E1A17] sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#38251B]" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3 rounded-sm border border-[#38251B]/20 bg-white/60 px-4 py-3 backdrop-blur-sm">
                <Award className="h-6 w-6 text-[#C9A45C]" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#101010] uppercase">
                    Google Rated {BUSINESS_INFO.googleRating}
                  </p>
                  <p className="text-xs text-[#38251B]/80">
                    Based on {BUSINESS_INFO.totalReviews} Verified Reviews
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#38251B] uppercase underline decoration-[#C9A45C] decoration-2 underline-offset-8 transition-colors hover:text-[#101010]"
              >
                <MapPin className="h-4 w-4 text-[#C9A45C]" />
                Visit Our Devanahalli Showroom
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
