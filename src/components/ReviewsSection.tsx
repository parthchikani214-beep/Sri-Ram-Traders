import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { BUSINESS_INFO, CUSTOMER_REVIEWS } from '../data/showroomData'

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-y border-[#C9A45C]/20 bg-[#211611] py-20 text-white sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(201,164,92,0.18) 0%, transparent 65%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Verified Google Rating Summary */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#C9A45C] uppercase">
              <span className="h-[1px] w-8 bg-[#C9A45C]" />
              <span>Customer Appreciation</span>
            </div>
            <h2 className="font-display text-4xl font-semibold text-white sm:text-5xl">
              Rated 5.0 by Our Showroom Visitors
            </h2>

            <div className="mt-8 inline-flex flex-col rounded-sm border border-[#C9A45C]/35 bg-[#101010]/70 p-6 backdrop-blur-md">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl font-bold text-[#C9A45C]">
                  {BUSINESS_INFO.googleRating}
                </span>
                <span className="text-xs font-semibold tracking-[0.18em] text-[#E9E1D5]/80 uppercase">
                  Google Rating
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-[#C9A45C] text-[#C9A45C]"
                  />
                ))}
              </div>

              <p className="mt-3 text-sm text-[#E9E1D5]/80">
                Total Reviews: <strong className="text-white">{BUSINESS_INFO.totalReviews}</strong>
              </p>
            </div>
          </motion.div>

          {/* Right: Supplied Verified Customer Excerpts */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {CUSTOMER_REVIEWS.map((review, idx) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                className="flex flex-col justify-between rounded-sm border border-[#C9A45C]/30 bg-[#101010]/85 p-8 shadow-xl"
              >
                <div>
                  <Quote className="h-8 w-8 text-[#C9A45C]/70" />
                  <p className="font-display mt-5 text-2xl font-medium italic leading-relaxed text-[#F7F3EC]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs font-semibold tracking-[0.18em] text-[#C9A45C] uppercase">
                    {review.source}
                  </span>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-[#C9A45C] text-[#C9A45C]"
                      />
                    ))}
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
