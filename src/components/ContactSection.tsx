import { motion } from 'framer-motion'
import { ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { BUSINESS_INFO } from '../data/showroomData'

export function ContactSection() {
  return (
    <section id="contact" className="relative bg-[#E9E1D5] py-20 text-[#1E1A17] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-[#38251B]/15 pb-10 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#38251B] uppercase">
              <span className="h-[1px] w-8 bg-[#C9A45C]" />
              <span>Visit Our Showroom</span>
            </div>
            <h2 className="font-display text-4xl font-semibold text-[#101010] sm:text-5xl">
              Connect with {BUSINESS_INFO.name}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#38251B]/85 sm:text-base">
            Visit our Devanahalli showroom in person or reach us directly by phone or WhatsApp for doors, frames, plywood, hardware, and interior consultations.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-sm border border-[#38251B]/20 bg-[#101010] p-8 text-white shadow-2xl lg:col-span-5"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#C9A45C] uppercase">
                Showroom Details
              </p>
              <h3 className="font-display mt-2 text-3xl font-semibold text-white">
                {BUSINESS_INFO.name}
              </h3>

              <div className="mt-8 space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#C9A45C]/35 bg-[#38251B]/50">
                    <MapPin className="h-5 w-5 text-[#C9A45C]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#C9A45C] uppercase">
                      Showroom Address
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E9E1D5]/90">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#C9A45C]/35 bg-[#38251B]/50">
                    <Phone className="h-5 w-5 text-[#C9A45C]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#C9A45C] uppercase">
                      Phone Number
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1.5 inline-block text-lg font-semibold tracking-wider text-white transition-colors hover:text-[#C9A45C]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 space-y-3 border-t border-white/10 pt-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C9A45C] px-5 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#101010] uppercase transition-colors hover:bg-[#DFC07F]"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>

                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C9A45C]/60 bg-[#38251B]/60 px-5 py-3.5 text-xs font-semibold tracking-[0.15em] text-white uppercase transition-colors hover:border-[#C9A45C] hover:bg-[#38251B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C9A45C]" />
                  WhatsApp
                </a>
              </div>

              <a
                href={BUSINESS_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-white/20 px-5 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#E9E1D5] uppercase transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
              >
                <Navigation className="h-4 w-4 text-[#C9A45C]" />
                Get Directions on Google Maps
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          </motion.div>

          {/* Right: Google Maps Integration */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col overflow-hidden rounded-sm border border-[#38251B]/25 bg-[#101010] shadow-2xl lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#171311] px-5 py-3.5 text-xs text-[#E9E1D5]">
              <span className="font-semibold tracking-[0.18em] text-[#C9A45C] uppercase">
                Location Map &mdash; Devanahalli
              </span>
              <span className="text-[#E9E1D5]/70">Opposite to Nideesh Honda, BB Road</span>
            </div>

            <div className="relative min-h-[360px] w-full flex-1 bg-[#1C1815]">
              <iframe
                title="Sri Ram Traders Devanahalli Google Maps Location"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[380px] w-full border-0"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
