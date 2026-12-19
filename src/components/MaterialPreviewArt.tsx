interface MaterialPreviewArtProps {
  variant: 'wpc' | 'upvc' | 'plywood' | 'kitchen' | 'interior'
}

/**
 * Architectural CAD-inspired material elevation & cross-section visuals
 * for categories without separate closeup photographs, preserving authenticity
 * without using fake stock storefronts.
 */
export function MaterialPreviewArt({ variant }: MaterialPreviewArtProps) {
  switch (variant) {
    case 'wpc':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#231914] via-[#151210] to-[#0f0e0d] p-6">
          <div className="absolute inset-0 opacity-20 wood-grain-subtle" />
          <svg viewBox="0 0 320 220" className="h-full w-full max-w-[280px] drop-shadow-2xl" aria-hidden="true">
            <defs>
              <linearGradient id="wpcFrame" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EDE6DA" />
                <stop offset="100%" stopColor="#BFB39F" />
              </linearGradient>
              <linearGradient id="wpcCore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8C5A34" />
                <stop offset="100%" stopColor="#4B2B17" />
              </linearGradient>
            </defs>
            {/* Outer WPC Chaukhat profile */}
            <rect x="48" y="16" width="224" height="190" rx="2" fill="none" stroke="url(#wpcFrame)" strokeWidth="14" />
            <rect x="64" y="30" width="192" height="170" fill="url(#wpcCore)" />
            {/* Minimal architectural grooves */}
            <line x1="88" y1="48" x2="88" y2="184" stroke="#C9A45C" strokeWidth="1.5" strokeOpacity="0.7" />
            <line x1="98" y1="48" x2="98" y2="184" stroke="#C9A45C" strokeWidth="1" strokeOpacity="0.45" />
            <rect x="228" y="102" width="6" height="32" rx="2" fill="#C9A45C" />
            {/* Moisture-shield badge */}
            <circle cx="246" cy="48" r="16" fill="#101010" fillOpacity="0.7" stroke="#C9A45C" strokeWidth="1" />
            <path d="M246 39 C242 45 240 48 240 51 A6 6 0 0 0 252 51 C252 48 250 45 246 39 Z" fill="#C9A45C" />
          </svg>
          <span className="absolute bottom-3 right-3 rounded border border-[#C9A45C]/30 bg-[#101010]/80 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#C9A45C] uppercase">
            WPC Composite Profile
          </span>
        </div>
      )

    case 'upvc':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#191d22] via-[#121417] to-[#0d0e10] p-6">
          <svg viewBox="0 0 320 220" className="h-full w-full max-w-[280px] drop-shadow-2xl" aria-hidden="true">
            <defs>
              <linearGradient id="glassPane" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#93B7CE" stopOpacity="0.24" />
                <stop offset="50%" stopColor="#E9E1D5" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#5D7B91" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            {/* Outer UPVC Frame */}
            <rect x="34" y="20" width="252" height="180" rx="2" fill="#E8E5DF" />
            <rect x="44" y="30" width="232" height="160" fill="#181C20" />
            {/* Twin Glass Panes */}
            <rect x="52" y="38" width="102" height="144" fill="url(#glassPane)" stroke="#D9D5CE" strokeWidth="6" />
            <rect x="166" y="38" width="102" height="144" fill="url(#glassPane)" stroke="#D9D5CE" strokeWidth="6" />
            {/* Diagonal glass sheen */}
            <line x1="66" y1="168" x2="124" y2="54" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="10" />
            <line x1="180" y1="168" x2="238" y2="54" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="10" />
            {/* Center Gold Handle */}
            <rect x="155" y="96" width="10" height="28" rx="2" fill="#C9A45C" />
          </svg>
          <span className="absolute bottom-3 right-3 rounded border border-[#C9A45C]/30 bg-[#101010]/80 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#C9A45C] uppercase">
            Multi-Chamber UPVC
          </span>
        </div>
      )

    case 'plywood':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B1D15] via-[#17120F] to-[#101010] p-6">
          <svg viewBox="0 0 320 220" className="h-full w-full max-w-[280px] drop-shadow-2xl" aria-hidden="true">
            {/* Stacked isometric plywood sheets showing multi-layer veneers */}
            {[0, 1, 2, 3, 4].map((layer) => {
              const yOffset = 132 - layer * 22
              const fill = layer % 2 === 0 ? '#9E6E42' : '#5E3B21'
              const topFill = layer === 4 ? '#C49566' : '#7E532F'
              return (
                <g key={layer}>
                  <polygon
                    points={`44,${yOffset} 170,${yOffset - 36} 276,${yOffset - 6} 150,${yOffset + 30}`}
                    fill={topFill}
                    stroke="#C9A45C"
                    strokeWidth="0.8"
                    strokeOpacity="0.45"
                  />
                  <polygon
                    points={`44,${yOffset} 150,${yOffset + 30} 150,${yOffset + 44} 44,${yOffset + 14}`}
                    fill={fill}
                  />
                  <polygon
                    points={`150,${yOffset + 30} 276,${yOffset - 6} 276,${yOffset + 8} 150,${yOffset + 44}`}
                    fill="#38251B"
                  />
                </g>
              )
            })}
          </svg>
          <span className="absolute bottom-3 right-3 rounded border border-[#C9A45C]/30 bg-[#101010]/80 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#C9A45C] uppercase">
            Cross-Bonded Veneers
          </span>
        </div>
      )

    case 'kitchen':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#231914] via-[#131110] to-[#0c0b0a] p-6">
          <svg viewBox="0 0 320 220" className="h-full w-full max-w-[280px] drop-shadow-2xl" aria-hidden="true">
            {/* Upper cabinets */}
            <rect x="28" y="24" width="84" height="58" fill="#38251B" stroke="#C9A45C" strokeOpacity="0.35" />
            <rect x="118" y="24" width="84" height="58" fill="#2A1B14" stroke="#C9A45C" strokeOpacity="0.35" />
            <rect x="208" y="24" width="84" height="58" fill="#38251B" stroke="#C9A45C" strokeOpacity="0.35" />
            {/* Backsplash */}
            <rect x="28" y="86" width="264" height="36" fill="#E9E1D5" fillOpacity="0.12" />
            {/* Countertop */}
            <rect x="24" y="122" width="272" height="10" rx="1" fill="#E9E1D5" />
            {/* Lower Drawers */}
            <rect x="28" y="132" width="86" height="32" fill="#241812" stroke="#C9A45C" strokeOpacity="0.3" />
            <rect x="28" y="166" width="86" height="32" fill="#241812" stroke="#C9A45C" strokeOpacity="0.3" />
            <rect x="118" y="132" width="86" height="66" fill="#38251B" stroke="#C9A45C" strokeOpacity="0.3" />
            <rect x="208" y="132" width="84" height="66" fill="#241812" stroke="#C9A45C" strokeOpacity="0.3" />
            {/* Gold Handles */}
            <line x1="56" y1="142" x2="86" y2="142" stroke="#C9A45C" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="56" y1="176" x2="86" y2="176" stroke="#C9A45C" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="161" y1="150" x2="161" y2="176" stroke="#C9A45C" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="250" y1="150" x2="250" y2="176" stroke="#C9A45C" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className="absolute bottom-3 right-3 rounded border border-[#C9A45C]/30 bg-[#101010]/80 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#C9A45C] uppercase">
            Modular Cabinetry
          </span>
        </div>
      )

    case 'interior':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#291C15] via-[#15110F] to-[#0e0c0b] p-6">
          <svg viewBox="0 0 320 220" className="h-full w-full max-w-[280px] drop-shadow-2xl" aria-hidden="true">
            {/* Architectural Fluted Wall Paneling */}
            {Array.from({ length: 12 }).map((_, idx) => (
              <rect
                key={idx}
                x={36 + idx * 12}
                y={26}
                width={7}
                height={168}
                fill={idx % 2 === 0 ? '#5C3A24' : '#38251B'}
              />
            ))}
            {/* Gold Accent Inlay */}
            <rect x="184" y="26" width="3" height="168" fill="#C9A45C" />
            {/* Sleek Interior Door Integration */}
            <rect x="196" y="26" width="88" height="168" fill="#2A1B13" stroke="#C9A45C" strokeOpacity="0.45" />
            <rect x="270" y="98" width="4" height="24" rx="1" fill="#C9A45C" />
          </svg>
          <span className="absolute bottom-3 right-3 rounded border border-[#C9A45C]/30 bg-[#101010]/80 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#C9A45C] uppercase">
            Architectural Paneling
          </span>
        </div>
      )
  }
}
