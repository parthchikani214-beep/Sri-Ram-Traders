import { motion } from 'framer-motion'
import {
  DoorClosed,
  Frame,
  KeyRound,
  Layers,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  Wind,
  Wrench,
} from 'lucide-react'
import { SERVICES_LIST, type ServiceItem } from '../data/showroomData'

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'h-5 w-5 text-[#C9A45C]'
  switch (name) {
    case 'wrench':
      return <Wrench className={cls} />
    case 'frame':
      return <Frame className={cls} />
    case 'layers':
      return <Layers className={cls} />
    case 'wind':
      return <Wind className={cls} />
    case 'shield':
      return <ShieldCheck className={cls} />
    case 'key':
      return <KeyRound className={cls} />
    case 'sparkles':
      return <Sparkles className={cls} />
    case 'door':
      return <DoorClosed className={cls} />
    case 'utensils':
      return <UtensilsCrossed className={cls} />
  }
}

export function ServicesSection() {
  return (
    <section id="services" className="relative bg-[#E9E1D5] py-20 text-[#1E1A17] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 border-b border-[#38251B]/15 pb-10 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#38251B] uppercase">
              <span className="h-[1px] w-8 bg-[#C9A45C]" />
              <span>Showroom Specialties</span>
            </div>
            <h2 className="font-display text-4xl font-semibold text-[#101010] sm:text-5xl">
              Specialized Services in Devanahalli
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#38251B]/85 sm:text-base">
            Trusted across Devanahalli, Karnataka for architectural door systems, wood joinery, structural plywood, hardware, and interior craftsmanship.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              className="group relative overflow-hidden rounded-sm border border-[#38251B]/15 bg-[#101010] p-7 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A45C]"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#C9A45C]/35 bg-[#38251B]/50 transition-colors group-hover:border-[#C9A45C] group-hover:bg-[#38251B]">
                  <ServiceIcon name={service.iconName} />
                </div>
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A45C]/80 uppercase">
                  {service.category}
                </span>
              </div>

              <h3 className="font-display text-xl font-medium leading-snug text-[#F7F3EC] transition-colors group-hover:text-[#C9A45C] sm:text-2xl">
                {service.title}
              </h3>

              <div className="mt-6 h-[1px] w-12 bg-[#C9A45C]/40 transition-all duration-300 group-hover:w-full group-hover:bg-[#C9A45C]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
