import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/showroomData'

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter(
          (item) => item.category === activeFilter || item.tags.includes(activeFilter),
        )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        )
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex, filteredItems.length])

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null

  return (
    <section id="gallery" className="relative bg-[#101010] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#C9A45C] uppercase">
              <span className="h-[1px] w-8 bg-[#C9A45C]" />
              <span>Real Showroom Photography</span>
            </div>
            <h2 className="font-display text-4xl font-semibold text-white sm:text-5xl">
              Showroom Photo Gallery
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#E9E1D5]/75">
            Authentic photographs of Sri Ram Traders &mdash; our BB Road storefront exterior, door display aisle, hardware studio wall, and handcrafted timber carvings.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const active = activeFilter === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveFilter(category)
                  setLightboxIndex(null)
                }}
                className={`rounded-sm border px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-all ${
                  active
                    ? 'border-[#C9A45C] bg-[#C9A45C] text-[#101010]'
                    : 'border-white/15 bg-[#171311] text-[#E9E1D5]/80 hover:border-[#C9A45C]/60 hover:text-[#C9A45C]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Modern Architectural Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.figure
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightboxIndex(idx)}
                className={`group relative cursor-pointer overflow-hidden rounded-sm border border-white/10 bg-[#171311] ${
                  activeFilter === 'All' && item.spanClass ? item.spanClass : ''
                }`}
              >
                <div className="aspect-[16/11] h-full w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.objectPosition ?? 'center center' }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#101010]/95 via-[#101010]/25 to-transparent p-5 opacity-90 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex items-center justify-between">
                    <span className="rounded-sm border border-[#C9A45C]/40 bg-[#101010]/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#C9A45C] uppercase backdrop-blur-sm">
                      {item.category}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#101010]/75 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5 text-[#C9A45C]" />
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#E9E1D5]/80">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Lightbox Preview */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-lg"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image preview"
              className="absolute right-5 top-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#101010]/80 text-white transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length,
                    )
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#101010]/80 text-white transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#101010]/80 text-white transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={activeLightboxItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-sm border border-[#C9A45C]/30 bg-[#14110F]"
            >
              <div className="flex max-h-[72vh] items-center justify-center bg-black">
                <img
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="flex flex-col justify-between gap-2 border-t border-white/10 p-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
                    {activeLightboxItem.category}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#E9E1D5]/80">
                    {activeLightboxItem.caption}
                  </p>
                </div>
                <span className="text-xs tracking-widest text-[#E9E1D5]/60">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
