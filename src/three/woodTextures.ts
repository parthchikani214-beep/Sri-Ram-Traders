import * as THREE from 'three'
import type { WoodFinishId } from '../data/showroomData'

export interface WoodMaterialPreset {
  id: WoodFinishId
  name: string
  subtitle: string
  baseHex: string
  grainHex: string
  highlightHex: string
  roughness: number
  metalness: number
  swatchGradient: string
}

export const WOOD_PRESETS: Record<WoodFinishId, WoodMaterialPreset> = {
  teak: {
    id: 'teak',
    name: 'Royal Burma Teak',
    subtitle: 'Warm Golden-Brown Timber',
    baseHex: '#7A4B2A',
    grainHex: '#432412',
    highlightHex: '#9A653A',
    roughness: 0.44,
    metalness: 0.04,
    swatchGradient: 'linear-gradient(135deg, #9A653A 0%, #6A3E20 55%, #432412 100%)',
  },
  walnut: {
    id: 'walnut',
    name: 'Dark Architectural Walnut',
    subtitle: 'Deep Espresso Wood Grain',
    baseHex: '#3E271C',
    grainHex: '#1D100A',
    highlightHex: '#593A2B',
    roughness: 0.4,
    metalness: 0.05,
    swatchGradient: 'linear-gradient(135deg, #593A2B 0%, #38251B 60%, #1D100A 100%)',
  },
  ebony: {
    id: 'ebony',
    name: 'Smoked Ebony Laminate',
    subtitle: 'Matte Charcoal Grain',
    baseHex: '#23201E',
    grainHex: '#100F0E',
    highlightHex: '#38332F',
    roughness: 0.34,
    metalness: 0.08,
    swatchGradient: 'linear-gradient(135deg, #38332F 0%, #201D1B 60%, #101010 100%)',
  },
  oak: {
    id: 'oak',
    name: 'Natural Heritage Oak',
    subtitle: 'Warm Beige-Sand Timber',
    baseHex: '#B68E61',
    grainHex: '#7E5B37',
    highlightHex: '#CCA77C',
    roughness: 0.5,
    metalness: 0.02,
    swatchGradient: 'linear-gradient(135deg, #CCA77C 0%, #B68E61 55%, #7E5B37 100%)',
  },
  'ivory-wpc': {
    id: 'ivory-wpc',
    name: 'Ivory WPC Satin',
    subtitle: 'Moisture-Proof Composite',
    baseHex: '#DDD3C4',
    grainHex: '#C2B49E',
    highlightHex: '#EDE6DA',
    roughness: 0.38,
    metalness: 0.03,
    swatchGradient: 'linear-gradient(135deg, #EDE6DA 0%, #DDD3C4 60%, #BBAE98 100%)',
  },
}

/**
 * Generates deterministic procedural wood color & bump CanvasTextures
 * so Three.js scenes load instantaneously with crisp natural wood grain.
 */
export function createWoodTextures(preset: WoodMaterialPreset): {
  map: THREE.CanvasTexture
  bumpMap: THREE.CanvasTexture
} {
  const width = 512
  const height = 512

  const colorCanvas = document.createElement('canvas')
  colorCanvas.width = width
  colorCanvas.height = height
  const ctx = colorCanvas.getContext('2d')!

  const bumpCanvas = document.createElement('canvas')
  bumpCanvas.width = width
  bumpCanvas.height = height
  const bCtx = bumpCanvas.getContext('2d')!

  // Base coat
  ctx.fillStyle = preset.baseHex
  ctx.fillRect(0, 0, width, height)

  bCtx.fillStyle = '#808080'
  bCtx.fillRect(0, 0, width, height)

  // Subtle vertical plank variation
  for (let i = 0; i < 6; i++) {
    const x = (i / 6) * width
    const w = width / 6
    ctx.fillStyle = i % 2 === 0 ? preset.highlightHex : preset.grainHex
    ctx.globalAlpha = 0.06
    ctx.fillRect(x, 0, w, height)
  }

  // Organic wood grain fibers
  const seedOffset = preset.id.length * 37
  for (let x = 0; x < width; x += 2) {
    const wave = Math.sin((x + seedOffset) * 0.045) * 8 + Math.cos(x * 0.12) * 3
    const alpha = 0.07 + Math.abs(Math.sin(x * 0.09)) * 0.16

    ctx.strokeStyle = preset.grainHex
    ctx.globalAlpha = alpha
    ctx.lineWidth = 1 + (x % 3 === 0 ? 1 : 0)
    ctx.beginPath()
    ctx.moveTo(x, 0)
    for (let y = 0; y <= height; y += 32) {
      const dx = Math.sin((y + seedOffset) * 0.015 + x * 0.02) * 2.2 + wave * 0.12
      ctx.lineTo(x + dx, y)
    }
    ctx.stroke()

    // Matching bump relief
    bCtx.strokeStyle = x % 4 === 0 ? '#555555' : '#9c9c9c'
    bCtx.globalAlpha = 0.18
    bCtx.lineWidth = 1
    bCtx.beginPath()
    bCtx.moveTo(x, 0)
    for (let y = 0; y <= height; y += 32) {
      const dx = Math.sin((y + seedOffset) * 0.015 + x * 0.02) * 2.2 + wave * 0.12
      bCtx.lineTo(x + dx, y)
    }
    bCtx.stroke()
  }

  // Fine pore ticks for realism
  ctx.globalAlpha = 0.12
  bCtx.globalAlpha = 0.2
  for (let i = 0; i < 420; i++) {
    const px = ((i * 97 + seedOffset) % width)
    const py = ((i * 193 + seedOffset * 3) % height)
    const len = 6 + (i % 18)
    ctx.fillStyle = preset.grainHex
    ctx.fillRect(px, py, 1, len)
    bCtx.fillStyle = '#404040'
    bCtx.fillRect(px, py, 1, len)
  }

  ctx.globalAlpha = 1
  bCtx.globalAlpha = 1

  const map = new THREE.CanvasTexture(colorCanvas)
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.RepeatWrapping
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 4

  const bumpMap = new THREE.CanvasTexture(bumpCanvas)
  bumpMap.wrapS = THREE.RepeatWrapping
  bumpMap.wrapT = THREE.RepeatWrapping
  bumpMap.anisotropy = 4

  return { map, bumpMap }
}

/**
 * Checks whether WebGL is supported on the current device cleanly.
 */
export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}
