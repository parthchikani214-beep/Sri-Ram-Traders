import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { createWoodTextures, isWebGLAvailable, WOOD_PRESETS } from '../three/woodTextures'

interface HeroDoor3DProps {
  isOpen: boolean
  onToggleOpen: () => void
}

/**
 * Renders a transparent-background Three.js architectural double wooden door
 * framing the real Sri Ram Traders storefront photograph with smooth opening physics,
 * realistic shadows, brushed-gold hardware, and pointer camera parallax.
 */
export function HeroDoor3D({ isOpen, onToggleOpen }: HeroDoor3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isOpenRef = useRef(isOpen)
  const [webglReady, setWebglReady] = useState<boolean>(() => isWebGLAvailable())

  useEffect(() => {
    isOpenRef.current = isOpen
  }, [isOpen])

  useEffect(() => {
    const container = containerRef.current
    if (!container || !webglReady) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      queueMicrotask(() => setWebglReady(false))
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    renderer.setPixelRatio(dpr)
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50,
    )
    camera.position.set(0, 0.15, 6.2)

    // Architectural studio lighting
    const hemiLight = new THREE.HemisphereLight('#fff5e4', '#1a120d', 1.1)
    scene.add(hemiLight)

    const shadowRes = window.innerWidth < 768 ? 512 : 1024
    const keyLight = new THREE.DirectionalLight('#ffe6be', 2.4)
    keyLight.position.set(3.5, 4.8, 5.2)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.width = shadowRes
    keyLight.shadow.mapSize.height = shadowRes
    keyLight.shadow.bias = -0.0005
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight('#C9A45C', 1.4)
    rimLight.position.set(-4.5, 2.5, -2.5)
    scene.add(rimLight)

    const warmFill = new THREE.PointLight('#d8a754', 1.6, 12)
    warmFill.position.set(0, 1.8, 3.2)
    scene.add(warmFill)

    // Textures & Materials
    const { map: walnutMap, bumpMap: walnutBump } = createWoodTextures(WOOD_PRESETS.walnut)
    const { map: teakMap, bumpMap: teakBump } = createWoodTextures(WOOD_PRESETS.teak)

    const frameMat = new THREE.MeshStandardMaterial({
      map: walnutMap,
      bumpMap: walnutBump,
      bumpScale: 0.015,
      roughness: 0.42,
      metalness: 0.06,
    })

    const leafMat = new THREE.MeshStandardMaterial({
      map: teakMap,
      bumpMap: teakBump,
      bumpScale: 0.02,
      roughness: 0.4,
      metalness: 0.05,
    })

    const panelInsetMat = new THREE.MeshStandardMaterial({
      map: walnutMap,
      bumpMap: walnutBump,
      bumpScale: 0.018,
      roughness: 0.48,
      metalness: 0.04,
    })

    const goldMat = new THREE.MeshStandardMaterial({
      color: '#C9A45C',
      roughness: 0.25,
      metalness: 0.88,
    })

    // Portal Group positioned slightly to the right on desktop so hero text breathes on left
    const portalGroup = new THREE.Group()
    scene.add(portalGroup)

    const doorWidth = 1.24
    const doorHeight = 3.25
    const doorDepth = 0.09
    const frameThick = 0.16

    // Outer Architectural Frame (Chaukhat)
    const leftPost = new THREE.Mesh(
      new THREE.BoxGeometry(frameThick, doorHeight + frameThick, 0.24),
      frameMat,
    )
    leftPost.position.set(-(doorWidth + frameThick / 2), 0, 0)
    leftPost.castShadow = true
    leftPost.receiveShadow = true
    portalGroup.add(leftPost)

    const rightPost = new THREE.Mesh(
      new THREE.BoxGeometry(frameThick, doorHeight + frameThick, 0.24),
      frameMat,
    )
    rightPost.position.set(doorWidth + frameThick / 2, 0, 0)
    rightPost.castShadow = true
    rightPost.receiveShadow = true
    portalGroup.add(rightPost)

    const topLintel = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth * 2 + frameThick * 2.4, frameThick * 1.15, 0.28),
      frameMat,
    )
    topLintel.position.set(0, doorHeight / 2 + frameThick * 0.55, 0.01)
    topLintel.castShadow = true
    portalGroup.add(topLintel)

    // Gold architectural trim line along lintel
    const lintelTrim = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth * 2 + frameThick * 1.8, 0.028, 0.295),
      goldMat,
    )
    lintelTrim.position.set(0, doorHeight / 2 + frameThick * 0.12, 0.015)
    portalGroup.add(lintelTrim)

    // Threshold sill
    const sill = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth * 2 + frameThick * 2.4, 0.08, 0.34),
      new THREE.MeshStandardMaterial({ color: '#171311', roughness: 0.35, metalness: 0.25 }),
    )
    sill.position.set(0, -doorHeight / 2 - 0.04, 0.02)
    sill.receiveShadow = true
    portalGroup.add(sill)

    // Helper to build one detailed door leaf anchored at hinge edge
    const buildDoorLeaf = (side: 'left' | 'right') => {
      const hingePivot = new THREE.Group()
      const dir = side === 'left' ? 1 : -1
      hingePivot.position.set(side === 'left' ? -doorWidth : doorWidth, 0, 0.02)

      const leafGroup = new THREE.Group()
      leafGroup.position.x = dir * (doorWidth / 2)
      hingePivot.add(leafGroup)

      // Main slab
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(doorWidth - 0.015, doorHeight - 0.02, doorDepth),
        leafMat,
      )
      slab.castShadow = true
      slab.receiveShadow = true
      leafGroup.add(slab)

      // 3 Architectural recessed/raised panels with gold hairline borders
      const panelHeights = [0.78, 1.05, 0.72]
      const panelYs = [1.0, 0.0, -1.0]

      panelHeights.forEach((pH, idx) => {
        const y = panelYs[idx]
        const panelW = doorWidth - 0.34

        const goldBorder = new THREE.Mesh(
          new THREE.BoxGeometry(panelW + 0.03, pH + 0.03, doorDepth + 0.012),
          goldMat,
        )
        goldBorder.position.set(0, y, 0)
        leafGroup.add(goldBorder)

        const panel = new THREE.Mesh(
          new THREE.BoxGeometry(panelW, pH, doorDepth + 0.024),
          panelInsetMat,
        )
        panel.position.set(0, y, 0)
        panel.castShadow = true
        leafGroup.add(panel)
      })

      // Vertical architectural pull handle near center seam
      const handleX = dir * (doorWidth / 2 - 0.14)
      const handleBackplate = new THREE.Mesh(
        new THREE.BoxGeometry(0.055, 0.95, doorDepth + 0.02),
        goldMat,
      )
      handleBackplate.position.set(handleX, -0.08, 0)
      leafGroup.add(handleBackplate)

      const handleBar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.016, 0.84, 16),
        goldMat,
      )
      handleBar.position.set(handleX, -0.08, doorDepth / 2 + 0.075)
      leafGroup.add(handleBar)

      // Standoff brackets
      ;[-0.32, 0.32].forEach((offsetY) => {
        const standoff = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.012, 0.08, 12),
          goldMat,
        )
        standoff.rotation.x = Math.PI / 2
        standoff.position.set(handleX, -0.08 + offsetY, doorDepth / 2 + 0.04)
        leafGroup.add(standoff)
      })

      // Hinges on outer edge
      ;[-1.15, 0, 1.15].forEach((hy) => {
        const hinge = new THREE.Mesh(
          new THREE.CylinderGeometry(0.022, 0.022, 0.14, 12),
          goldMat,
        )
        hinge.position.set(-dir * (doorWidth / 2 - 0.01), hy, doorDepth / 2 + 0.01)
        leafGroup.add(hinge)
      })

      return hingePivot
    }

    const leftHinge = buildDoorLeaf('left')
    const rightHinge = buildDoorLeaf('right')
    portalGroup.add(leftHinge)
    portalGroup.add(rightHinge)

    // Responsive placement & scaling
    const updateLayout = () => {
      if (!container) return
      const w = container.clientWidth
      const h = Math.max(container.clientHeight, 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)

      if (w >= 1024) {
        portalGroup.position.set(1.35, -0.05, 0)
        portalGroup.scale.setScalar(1.0)
      } else if (w >= 640) {
        portalGroup.position.set(0.4, -0.1, -0.4)
        portalGroup.scale.setScalar(0.86)
      } else {
        portalGroup.position.set(0, -0.25, -0.9)
        portalGroup.scale.setScalar(0.72)
      }
    }
    updateLayout()

    const resizeObserver = new ResizeObserver(updateLayout)
    resizeObserver.observe(container)

    // Pointer parallax
    const targetPointer = { x: 0, y: 0 }
    const currentPointer = { x: 0, y: 0 }

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      targetPointer.x = nx
      targetPointer.y = ny
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    // Visibility / scroll pause optimization
    let inViewport = true
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    intersectionObserver.observe(container)

    let currentAngle = 0
    let rafId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!inViewport) return

      const dt = Math.min(clock.getDelta(), 0.05)
      const targetAngle = isOpenRef.current ? 1.28 : 0 // ~73 degrees open inward/outward

      // Smooth damped door swing
      currentAngle += (targetAngle - currentAngle) * Math.min(1, dt * 2.8)
      leftHinge.rotation.y = -currentAngle
      rightHinge.rotation.y = currentAngle

      // Smooth camera parallax
      currentPointer.x += (targetPointer.x - currentPointer.x) * Math.min(1, dt * 4)
      currentPointer.y += (targetPointer.y - currentPointer.y) * Math.min(1, dt * 4)

      camera.position.x = currentPointer.x * 0.28
      camera.position.y = 0.15 - currentPointer.y * 0.16
      camera.lookAt(
        portalGroup.position.x * 0.25,
        portalGroup.position.y * 0.5,
        0,
      )

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      portalGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose()
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose())
          } else {
            obj.material.dispose()
          }
        }
      })
      walnutMap.dispose()
      walnutBump.dispose()
      teakMap.dispose()
      teakBump.dispose()
      frameMat.dispose()
      leafMat.dispose()
      panelInsetMat.dispose()
      goldMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [webglReady])

  if (!webglReady) {
    // Graceful CSS 3D fallback for devices without WebGL
    return (
      <div
        onClick={onToggleOpen}
        aria-label="Architectural Wooden Door Entrance"
        className="pointer-events-auto absolute inset-0 flex items-center justify-end pr-8 lg:pr-24 cursor-pointer select-none"
      >
        <div className="relative h-[420px] w-[280px] sm:h-[480px] sm:w-[340px] border-[10px] border-[#38251B] shadow-2xl perspective-[1200px]">
          <div className="absolute inset-0 border border-[#C9A45C]/40 pointer-events-none" />
          <div
            className="absolute inset-y-0 left-0 w-1/2 origin-left bg-gradient-to-br from-[#6B3F22] to-[#38251B] border-r border-[#C9A45C]/40 transition-transform duration-1000 ease-out"
            style={{ transform: isOpen ? 'rotateY(-68deg)' : 'rotateY(0deg)' }}
          />
          <div
            className="absolute inset-y-0 right-0 w-1/2 origin-right bg-gradient-to-bl from-[#6B3F22] to-[#38251B] border-l border-[#C9A45C]/40 transition-transform duration-1000 ease-out"
            style={{ transform: isOpen ? 'rotateY(68deg)' : 'rotateY(0deg)' }}
          />
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      onClick={onToggleOpen}
      title="Click to swing the 3D showroom doors open or closed"
      className="absolute inset-0 z-10 cursor-pointer"
    />
  )
}
