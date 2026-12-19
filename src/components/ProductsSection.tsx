import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Box, Check, MessageCircle, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  BUSINESS_INFO,
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type WoodFinishId,
} from '../data/showroomData'
import { MaterialPreviewArt } from './MaterialPreviewArt'

interface ProductsSectionProps {
  onSelectShowcaseFinish: (finish: WoodFinishId) => void
}

export function ProductsSection({ onSelectShowcaseFinish }: ProductsSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductCategory | null>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleOpenIn3D = (finish: WoodFinishId) => {
    setSelectedProduct(null)
    onSelectShowcaseFinish(finish)
    document.getElementById('showcase-3d')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="products" className="relative bg-[#101010] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#C9A45C] uppercase">
              <span className="h-[1px] w-8 bg-[#C9A45C]" />
              <span>Architectural Collections</span>
            </div>
            <h2 className="font-display text-4xl font-semibold text-white sm:text-5xl">
              Curated Product Collections
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#E9E1D5]/75 sm:text-base">
            Explore our complete range of doors, frames, plywood, hardware, fenestration, and interior solutions available at our Devanahalli showroom.
          </p>
        </motion.div>

        {/* 9 Product Category Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25) }}
              className="group flex flex-col overflow-hidden rounded-sm border border-white/10 bg-[#171311] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C9A45C]/60 hover:shadow-[0_20px_45px_rgba(0,0,0,0.6)]"
            >
              {/* Card Visual */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101010]">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={`${item.title} at Sri Ram Traders Devanahalli`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.imagePosition ?? 'center center' }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                    <MaterialPreviewArt variant={item.visualVariant ?? 'interior'} />
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171311] via-transparent to-black/20" />
                <span className="absolute left-4 top-4 rounded-sm border border-[#C9A45C]/40 bg-[#101010]/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#C9A45C] uppercase backdrop-blur-md">
                  0{idx + 1} &bull; {item.subtitle}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-white transition-colors group-hover:text-[#C9A45C]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#E9E1D5]/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(item)}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#C9A45C] uppercase transition-colors hover:text-[#DFC07F]"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  {item.showcaseFinish && (
                    <button
                      type="button"
                      onClick={() => handleOpenIn3D(item.showcaseFinish!)}
                      className="inline-flex items-center gap-1.5 text-[11px] tracking-wider text-[#E9E1D5]/65 transition-colors hover:text-[#C9A45C]"
                    >
                      <Box className="h-3.5 w-3.5 text-[#C9A45C]" />
                      <span>3D View</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Category Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-product-title"
              className="relative w-full max-w-2xl overflow-hidden rounded-sm border border-[#C9A45C]/40 bg-[#171311] text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#101010]/80 text-white transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/8] w-full overflow-hidden bg-[#101010]">
                {selectedProduct.image ? (
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    style={{ objectPosition: selectedProduct.imagePosition ?? 'center center' }}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <MaterialPreviewArt variant={selectedProduct.visualVariant ?? 'interior'} />
                )}
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#C9A45C] uppercase">
                  {selectedProduct.subtitle}
                </p>
                <h3
                  id="modal-product-title"
                  className="font-display mt-1 text-3xl font-semibold text-white"
                >
                  {selectedProduct.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E9E1D5]/85 sm:text-base">
                  {selectedProduct.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-y border-white/10 py-4">
                  {selectedProduct.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5 text-sm text-[#E9E1D5]/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/917373773069?text=${encodeURIComponent(
                      `Hello Sri Ram Traders, I would like to know more about ${selectedProduct.title} at your Devanahalli showroom.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#C9A45C] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#101010] uppercase transition-colors hover:bg-[#DFC07F]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Inquire on WhatsApp
                  </a>

                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C9A45C]/45 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#E9E1D5] uppercase transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
                  >
                    <Phone className="h-4 w-4 text-[#C9A45C]" />
                    Call Showroom
                  </a>

                  {selectedProduct.showcaseFinish && (
                    <button
                      type="button"
                      onClick={() => handleOpenIn3D(selectedProduct.showcaseFinish!)}
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
                    >
                      <Box className="h-4 w-4 text-[#C9A45C]" />
                      Inspect in 3D
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
