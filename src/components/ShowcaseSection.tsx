import { motion } from 'framer-motion'
import { DoorOpen, Eye, Move3d, RotateCw } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import type { WoodFinishId } from '../data/showroomData'
import { WOOD_PRESETS } from '../three/woodTextures'
import type {
  CameraPresetId,
  DoorStyleId,
  HardwareFinishId,
} from './DoorShowcase3D'

const DoorShowcase3D = lazy(() =>
  import('./DoorShowcase3D').then((m) => ({ default: m.DoorShowcase3D })),
)

interface ShowcaseSectionProps {
  woodFinish: WoodFinishId
  onChangeWoodFinish: (finish: WoodFinishId) => void
}

const DOOR_STYLES: Array<{ id: DoorStyleId; label: string; desc: string }> = [
  { id: 'panel', label: 'Classic Panel', desc: 'Raised 3-tier wood molding' },
  { id: 'fluted', label: 'Fluted & Gold', desc: 'Vertical slats with gold strip' },
  { id: 'flush', label: 'Modern Flush', desc: 'Sleek horizontal inlays' },
  { id: 'heritage', label: 'Heritage Arch', desc: 'Carved crown & gold accents' },
]

const HARDWARE_OPTIONS: Array<{ id: HardwareFinishId; label: string; dotColor: string }> = [
  { id: 'gold', label: 'Luxury Gold', dotColor: '#C9A45C' },
  { id: 'obsidian', label: 'Matte Black', dotColor: '#1E1E1E' },
  { id: 'steel', label: 'Satin Steel', dotColor: '#CFD5DC' },
]

export function ShowcaseSection({
  woodFinish,
  onChangeWoodFinish,
}: ShowcaseSectionProps) {
  const [doorStyle, setDoorStyle] = useState<DoorStyleId>('panel')
  const [hardwareFinish, setHardwareFinish] = useState<HardwareFinishId>('gold')
  const [isDoorOpen, setIsDoorOpen] = useState(false)
  const [autoRotate, setAutoRotate] = useState(true)
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('perspective')

  const activePreset = WOOD_PRESETS[woodFinish]

  return (
    <section
      id="showcase-3d"
      className="relative overflow-hidden border-y border-[#C9A45C]/20 bg-[#14100E] py-20 text-white sm:py-28"
    >
      {/* Subtle Radial Studio Backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 35% 50%, rgba(56,37,27,0.5) 0%, rgba(16,16,16,0.98) 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#C9A45C] uppercase">
              <span className="h-[1px] w-8 bg-[#C9A45C]" />
              <span>Interactive 3D Studio</span>
            </div>
            <h2 className="font-display text-4xl font-semibold text-white sm:text-5xl">
              3D Interactive Door Showcase
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#E9E1D5]/75">
            Drag to rotate 360&deg;, preview wood grains, architectural styles, and hardware finishes in real-time lighting before visiting our Devanahalli showroom.
          </p>
        </motion.div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: 3D Viewport Stage */}
          <div className="relative flex min-h-[440px] flex-col overflow-hidden rounded-sm border border-[#C9A45C]/30 bg-[#101010] shadow-2xl sm:min-h-[540px] lg:col-span-7">
            {/* Top HUD */}
            <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101010]/80 px-3.5 py-1.5 text-[11px] tracking-wider text-[#E9E1D5] backdrop-blur-md">
                <Move3d className="h-3.5 w-3.5 text-[#C9A45C]" />
                <span>Drag to Rotate &bull; {activePreset.name}</span>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsDoorOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-medium tracking-wider uppercase transition-all ${
                    isDoorOpen
                      ? 'border-[#C9A45C] bg-[#C9A45C] text-[#101010]'
                      : 'border-white/20 bg-[#101010]/80 text-[#E9E1D5] hover:border-[#C9A45C]'
                  }`}
                >
                  <DoorOpen className="h-3.5 w-3.5" />
                  {isDoorOpen ? 'Close Leaf' : 'Swing Open'}
                </button>

                <button
                  type="button"
                  onClick={() => setAutoRotate((prev) => !prev)}
                  aria-label="Toggle auto rotation"
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase transition-all ${
                    autoRotate
                      ? 'border-[#C9A45C]/60 bg-[#38251B]/80 text-[#C9A45C]'
                      : 'border-white/20 bg-[#101010]/80 text-[#E9E1D5]/75 hover:border-[#C9A45C]'
                  }`}
                >
                  <RotateCw className={`h-3.5 w-3.5 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
                  <span className="hidden sm:inline">Orbit</span>
                </button>
              </div>
            </div>

            {/* 3D Canvas */}
            <div className="h-[440px] w-full flex-1 sm:h-[540px]">
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center text-xs tracking-[0.2em] text-[#C9A45C] uppercase">
                    Loading 3D Architectural Studio...
                  </div>
                }
              >
                <DoorShowcase3D
                  woodFinish={woodFinish}
                  doorStyle={doorStyle}
                  hardwareFinish={hardwareFinish}
                  isDoorOpen={isDoorOpen}
                  autoRotate={autoRotate}
                  cameraPreset={cameraPreset}
                />
              </Suspense>
            </div>

            {/* Camera Angle Presets Bottom Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#14110F]/95 px-4 py-3">
              <div className="flex items-center gap-1.5 text-xs text-[#E9E1D5]/70">
                <Eye className="h-3.5 w-3.5 text-[#C9A45C]" />
                <span>Camera Angle:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'perspective', label: '3/4 Studio' },
                    { id: 'front', label: 'Front Elevation' },
                    { id: 'hardware', label: 'Handle Detail' },
                  ] as const
                ).map((cam) => (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => {
                      setCameraPreset(cam.id)
                      if (cam.id !== 'perspective') setAutoRotate(false)
                    }}
                    className={`rounded-sm border px-3 py-1 text-[11px] font-medium tracking-wider uppercase transition-colors ${
                      cameraPreset === cam.id
                        ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#C9A45C]'
                        : 'border-white/15 text-[#E9E1D5]/75 hover:border-[#C9A45C]/50'
                    }`}
                  >
                    {cam.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Configuration Panel */}
          <div className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#181412] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-7">
              {/* 1. Wood Finish Selector */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
                    01. Wood &amp; Material Finish
                  </h3>
                  <span className="text-xs text-[#E9E1D5]/70">{activePreset.subtitle}</span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {(Object.keys(WOOD_PRESETS) as WoodFinishId[]).map((key) => {
                    const preset = WOOD_PRESETS[key]
                    const active = woodFinish === key
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onChangeWoodFinish(key)}
                        className={`flex items-center gap-3.5 rounded-sm border p-3 text-left transition-all ${
                          active
                            ? 'border-[#C9A45C] bg-[#38251B]/50 shadow-[0_0_20px_rgba(201,164,92,0.12)]'
                            : 'border-white/10 bg-[#101010]/60 hover:border-white/25'
                        }`}
                      >
                        <span
                          className="h-9 w-9 shrink-0 rounded-sm border border-white/20 shadow-inner"
                          style={{ background: preset.swatchGradient }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-white">{preset.name}</p>
                          <p className="truncate text-xs text-[#E9E1D5]/65">{preset.subtitle}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 2. Architectural Style */}
              <div>
                <h3 className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
                  02. Architectural Door Profile
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {DOOR_STYLES.map((style) => {
                    const active = doorStyle === style.id
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => setDoorStyle(style.id)}
                        className={`rounded-sm border p-3 text-left transition-all ${
                          active
                            ? 'border-[#C9A45C] bg-[#C9A45C]/15'
                            : 'border-white/10 bg-[#101010]/50 hover:border-white/25'
                        }`}
                      >
                        <p className="text-xs font-semibold text-white">{style.label}</p>
                        <p className="mt-0.5 text-[11px] text-[#E9E1D5]/65">{style.desc}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 3. Hardware Finish */}
              <div>
                <h3 className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#C9A45C] uppercase">
                  03. Hardware &amp; Handle Finish
                </h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {HARDWARE_OPTIONS.map((hw) => {
                    const active = hardwareFinish === hw.id
                    return (
                      <button
                        key={hw.id}
                        type="button"
                        onClick={() => setHardwareFinish(hw.id)}
                        className={`flex flex-col items-center gap-2 rounded-sm border px-2 py-3 text-center transition-all ${
                          active
                            ? 'border-[#C9A45C] bg-[#C9A45C]/15'
                            : 'border-white/10 bg-[#101010]/50 hover:border-white/25'
                        }`}
                      >
                        <span
                          className="h-5 w-5 rounded-full border border-white/30"
                          style={{ backgroundColor: hw.dotColor }}
                        />
                        <span className="text-[11px] font-medium text-[#E9E1D5]">{hw.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-white/10 pt-5">
              <a
                href={`https://wa.me/917373773069?text=${encodeURIComponent(
                  `Hello Sri Ram Traders, I explored your 3D Door Showcase (${activePreset.name}, ${doorStyle} profile with ${hardwareFinish} hardware) and would like to visit your showroom.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center rounded-sm bg-[#C9A45C] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#101010] uppercase transition-colors hover:bg-[#DFC07F]"
              >
                Discuss This Finish with Showroom
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
