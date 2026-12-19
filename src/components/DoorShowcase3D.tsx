import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import type { WoodFinishId } from '../data/showroomData'
import { createWoodTextures, isWebGLAvailable, WOOD_PRESETS } from '../three/woodTextures'

export type DoorStyleId = 'panel' | 'fluted' | 'flush' | 'heritage'
export type HardwareFinishId = 'gold' | 'obsidian' | 'steel'
export type CameraPresetId = 'perspective' | 'front' | 'hardware'

interface DoorShowcase3DProps {
  woodFinish: WoodFinishId
  doorStyle: DoorStyleId
  hardwareFinish: HardwareFinishId
  isDoorOpen: boolean
  autoRotate: boolean
  cameraPreset: CameraPresetId
}

const HARDWARE_COLORS: Record<HardwareFinishId, { color: string; roughness: number; metalness: number }> = {
  gold: { color: '#C9A45C', roughness: 0.24, metalness: 0.9 },
  obsidian: { color: '#1F1E1D', roughness: 0.45, metalness: 0.6 },
  steel: { color: '#CFD5DC', roughness: 0.22, metalness: 0.92 },
}

const CAMERA_PRESETS: Record<CameraPresetId, { yaw: number; pitch: number; dist: number; targetY: number }> = {
  perspective: { yaw: 0.36, pitch: 0.08, dist: 5.2, targetY: 0 },
  front: { yaw: 0, pitch: 0.02, dist: 5.1, targetY: 0 },
  hardware: { yaw: -0.45, pitch: 0.05, dist: 3.15, targetY: -0.1 },
}

/**
 * Interactive Three.js 3D Door Showcase supporting real-time wood finish switching,
 * architectural door profiles, metallic hardware presets, drag-to-orbit rotation,
 * and hinge swing animation with WebGL fallback & off-screen pausing.
 */
export function DoorShowcase3D({
  woodFinish,
  doorStyle,
  hardwareFinish,
  isDoorOpen,
  autoRotate,
  cameraPreset,
}: DoorShowcase3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webglReady, setWebglReady] = useState<boolean>(() => isWebGLAvailable())

  // Live refs read by the animation loop without recreating the WebGL context
  const stateRef = useRef({
    isDoorOpen,
    autoRotate,
    targetYaw: CAMERA_PRESETS[cameraPreset].yaw,
    targetPitch: CAMERA_PRESETS[cameraPreset].pitch,
    targetDist: CAMERA_PRESETS[cameraPreset].dist,
    targetY: CAMERA_PRESETS[cameraPreset].targetY,
  })

  const rebuildDoorRef = useRef<(() => void) | null>(null)
  const activeConfigRef = useRef({ woodFinish, doorStyle, hardwareFinish })

  useEffect(() => {
    stateRef.current.isDoorOpen = isDoorOpen
  }, [isDoorOpen])

  useEffect(() => {
    stateRef.current.autoRotate = autoRotate
  }, [autoRotate])

  useEffect(() => {
    const preset = CAMERA_PRESETS[cameraPreset]
    stateRef.current.targetYaw = preset.yaw
    stateRef.current.targetPitch = preset.pitch
    stateRef.current.targetDist = preset.dist
    stateRef.current.targetY = preset.targetY
  }, [cameraPreset])

  useEffect(() => {
    activeConfigRef.current = { woodFinish, doorStyle, hardwareFinish }
    rebuildDoorRef.current?.()
  }, [woodFinish, doorStyle, hardwareFinish])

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
    renderer.toneMappingExposure = 1.18
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50,
    )

    // Lighting setup
    const hemi = new THREE.HemisphereLight('#fff6e8', '#1a1410', 0.95)
    scene.add(hemi)

    const shadowRes = window.innerWidth < 768 ? 512 : 1024
    const mainSpot = new THREE.SpotLight('#ffebd1', 42, 18, Math.PI / 4, 0.45, 1.4)
    mainSpot.position.set(3.6, 5.2, 4.8)
    mainSpot.castShadow = true
    mainSpot.shadow.mapSize.width = shadowRes
    mainSpot.shadow.mapSize.height = shadowRes
    mainSpot.shadow.bias = -0.0004
    scene.add(mainSpot)

    const rimLight = new THREE.DirectionalLight('#C9A45C', 1.35)
    rimLight.position.set(-4, 3, -3.5)
    scene.add(rimLight)

    const fillLight = new THREE.DirectionalLight('#e8d9c4', 0.7)
    fillLight.position.set(-3.5, 1.5, 3.5)
    scene.add(fillLight)

    // Architectural studio pedestal floor
    const pedestalGeo = new THREE.CylinderGeometry(2.15, 2.25, 0.14, 48)
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: '#191512',
      roughness: 0.45,
      metalness: 0.25,
    })
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat)
    pedestal.position.y = -1.78
    pedestal.receiveShadow = true
    scene.add(pedestal)

    const pedestalRingGeo = new THREE.TorusGeometry(2.16, 0.014, 12, 64)
    const pedestalRingMat = new THREE.MeshStandardMaterial({
      color: '#C9A45C',
      roughness: 0.25,
      metalness: 0.9,
    })
    const pedestalRing = new THREE.Mesh(pedestalRingGeo, pedestalRingMat)
    pedestalRing.rotation.x = Math.PI / 2
    pedestalRing.position.y = -1.71
    scene.add(pedestalRing)

    const assemblyRoot = new THREE.Group()
    scene.add(assemblyRoot)

    let hingePivot = new THREE.Group()
    let disposableResources: Array<{ dispose: () => void }> = []

    const clearAssembly = () => {
      assemblyRoot.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose()
        }
      })
      while (assemblyRoot.children.length > 0) {
        assemblyRoot.remove(assemblyRoot.children[0])
      }
      disposableResources.forEach((r) => r.dispose())
      disposableResources = []
    }

    const buildDoorAssembly = () => {
      clearAssembly()

      const { woodFinish: wf, doorStyle: ds, hardwareFinish: hf } = activeConfigRef.current
      const preset = WOOD_PRESETS[wf]
      const { map, bumpMap } = createWoodTextures(preset)
      disposableResources.push(map, bumpMap)

      const woodMat = new THREE.MeshStandardMaterial({
        map,
        bumpMap,
        bumpScale: 0.022,
        roughness: preset.roughness,
        metalness: preset.metalness,
      })

      const accentWoodMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(preset.grainHex).lerp(new THREE.Color('#140d09'), 0.35),
        bumpMap,
        bumpScale: 0.018,
        roughness: Math.min(preset.roughness + 0.08, 0.7),
        metalness: 0.04,
      })

      const hwSpec = HARDWARE_COLORS[hf]
      const hwMat = new THREE.MeshStandardMaterial({
        color: hwSpec.color,
        roughness: hwSpec.roughness,
        metalness: hwSpec.metalness,
      })

      const goldInlayMat = new THREE.MeshStandardMaterial({
        color: '#C9A45C',
        roughness: 0.25,
        metalness: 0.88,
      })

      disposableResources.push(woodMat, accentWoodMat, hwMat, goldInlayMat)

      const doorW = 1.56
      const doorH = 3.24
      const doorD = 0.095
      const frameT = 0.14

      // Outer Chaukhat Frame
      const leftJamb = new THREE.Mesh(
        new THREE.BoxGeometry(frameT, doorH + frameT, 0.24),
        accentWoodMat,
      )
      leftJamb.position.set(-(doorW / 2 + frameT / 2), 0, 0)
      leftJamb.castShadow = true
      leftJamb.receiveShadow = true
      assemblyRoot.add(leftJamb)

      const rightJamb = new THREE.Mesh(
        new THREE.BoxGeometry(frameT, doorH + frameT, 0.24),
        accentWoodMat,
      )
      rightJamb.position.set(doorW / 2 + frameT / 2, 0, 0)
      rightJamb.castShadow = true
      rightJamb.receiveShadow = true
      assemblyRoot.add(rightJamb)

      const headJamb = new THREE.Mesh(
        new THREE.BoxGeometry(doorW + frameT * 2.25, frameT * 1.15, 0.27),
        accentWoodMat,
      )
      headJamb.position.set(0, doorH / 2 + frameT * 0.55, 0)
      headJamb.castShadow = true
      assemblyRoot.add(headJamb)

      // Heritage carved crown option
      if (ds === 'heritage') {
        const archCrown = new THREE.Mesh(
          new THREE.CylinderGeometry(doorW * 0.56, doorW * 0.56, 0.22, 32, 1, false, 0, Math.PI),
          woodMat,
        )
        archCrown.rotation.z = Math.PI / 2
        archCrown.rotation.y = Math.PI / 2
        archCrown.scale.set(0.35, 1, 1)
        archCrown.position.set(0, doorH / 2 + frameT * 1.1, 0)
        archCrown.castShadow = true
        assemblyRoot.add(archCrown)

        const finial = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.09, 0),
          goldInlayMat,
        )
        finial.position.set(0, doorH / 2 + frameT * 1.85, 0.08)
        assemblyRoot.add(finial)
      }

      // Hinge pivot at left jamb inside edge
      hingePivot = new THREE.Group()
      hingePivot.position.set(-doorW / 2, 0, 0.01)
      assemblyRoot.add(hingePivot)

      const leafGroup = new THREE.Group()
      leafGroup.position.x = doorW / 2
      hingePivot.add(leafGroup)

      // Main Door Leaf Slab
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(doorW - 0.02, doorH - 0.02, doorD),
        woodMat,
      )
      slab.castShadow = true
      slab.receiveShadow = true
      leafGroup.add(slab)

      // Architectural style detailing (both front and back faces)
      if (ds === 'panel' || ds === 'heritage') {
        const tiers = ds === 'heritage' ? [0.76, 1.02, 0.72] : [0.85, 0.92, 0.76]
        const ys = [1.02, 0.02, -0.98]

        tiers.forEach((pH, idx) => {
          const pW = doorW - 0.36
          const y = ys[idx]

          const molding = new THREE.Mesh(
            new THREE.BoxGeometry(pW + 0.05, pH + 0.05, doorD + 0.016),
            ds === 'heritage' ? goldInlayMat : accentWoodMat,
          )
          molding.position.set(0, y, 0)
          leafGroup.add(molding)

          const innerPanel = new THREE.Mesh(
            new THREE.BoxGeometry(pW, pH, doorD + 0.032),
            woodMat,
          )
          innerPanel.position.set(0, y, 0)
          innerPanel.castShadow = true
          leafGroup.add(innerPanel)
        })
      } else if (ds === 'fluted') {
        const slatCount = 9
        const areaW = doorW - 0.38
        const step = areaW / slatCount
        for (let i = 0; i < slatCount; i++) {
          const sx = -areaW / 2 + step * (i + 0.5)
          const slat = new THREE.Mesh(
            new THREE.BoxGeometry(step * 0.58, doorH - 0.28, doorD + 0.024),
            accentWoodMat,
          )
          slat.position.set(sx, 0, 0)
          slat.castShadow = true
          leafGroup.add(slat)
        }

        // Gold vertical accent inlay
        const goldStrip = new THREE.Mesh(
          new THREE.BoxGeometry(0.028, doorH - 0.22, doorD + 0.03),
          goldInlayMat,
        )
        goldStrip.position.set(doorW * 0.24, 0, 0)
        leafGroup.add(goldStrip)
      } else if (ds === 'flush') {
        // Contemporary flush door with clean horizontal metallic inlays
        ;[-0.85, -0.25, 0.35, 0.95].forEach((gy) => {
          const groove = new THREE.Mesh(
            new THREE.BoxGeometry(doorW - 0.16, 0.024, doorD + 0.016),
            goldInlayMat,
          )
          groove.position.set(0, gy, 0)
          leafGroup.add(groove)
        })
      }

      // Architectural Handle & Lockset (front + back)
      const handleX = doorW / 2 - 0.16
      ;[-1, 1].forEach((face) => {
        const zFace = face * (doorD / 2)

        const escutcheon = new THREE.Mesh(
          new THREE.BoxGeometry(0.068, 0.38, 0.018),
          hwMat,
        )
        escutcheon.position.set(handleX, -0.05, zFace + face * 0.008)
        leafGroup.add(escutcheon)

        const neck = new THREE.Mesh(
          new THREE.CylinderGeometry(0.016, 0.016, 0.075, 14),
          hwMat,
        )
        neck.rotation.x = Math.PI / 2
        neck.position.set(handleX, 0.03, zFace + face * 0.045)
        leafGroup.add(neck)

        const lever = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.028, 0.024),
          hwMat,
        )
        lever.position.set(handleX - 0.07, 0.03, zFace + face * 0.085)
        lever.castShadow = true
        leafGroup.add(lever)

        // Architectural pull bar above lockset for main-door feel
        const pullBar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.014, 0.014, 0.62, 16),
          hwMat,
        )
        pullBar.position.set(handleX, 0.56, zFace + face * 0.075)
        pullBar.castShadow = true
        leafGroup.add(pullBar)

        ;[0.32, 0.8].forEach((py) => {
          const bracket = new THREE.Mesh(
            new THREE.CylinderGeometry(0.011, 0.011, 0.075, 12),
            hwMat,
          )
          bracket.rotation.x = Math.PI / 2
          bracket.position.set(handleX, py, zFace + face * 0.04)
          leafGroup.add(bracket)
        })
      })

      // 3 Hinges along left edge
      ;[-1.15, 0, 1.15].forEach((hy) => {
        const hinge = new THREE.Mesh(
          new THREE.CylinderGeometry(0.024, 0.024, 0.14, 14),
          hwMat,
        )
        hinge.position.set(-doorW / 2 + 0.01, hy, doorD / 2 + 0.012)
        leafGroup.add(hinge)
      })
    }

    rebuildDoorRef.current = buildDoorAssembly
    buildDoorAssembly()

    // Pointer / touch orbit controls with damping
    let isDragging = false
    let prevX = 0
    let prevY = 0

    const canvasEl = renderer.domElement
    canvasEl.style.touchAction = 'pan-y'

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true
      prevX = e.clientX
      prevY = e.clientY
      canvasEl.setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return
      const dx = e.clientX - prevX
      const dy = e.clientY - prevY
      prevX = e.clientX
      prevY = e.clientY

      stateRef.current.targetYaw -= dx * 0.009
      stateRef.current.targetPitch = Math.max(
        -0.35,
        Math.min(0.42, stateRef.current.targetPitch + dy * 0.006),
      )
    }

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false
      if (canvasEl.hasPointerCapture(e.pointerId)) {
        canvasEl.releasePointerCapture(e.pointerId)
      }
    }

    canvasEl.addEventListener('pointerdown', onPointerDown)
    canvasEl.addEventListener('pointermove', onPointerMove)
    canvasEl.addEventListener('pointerup', onPointerUp)
    canvasEl.addEventListener('pointercancel', onPointerUp)

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = Math.max(container.clientHeight, 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(container)

    let inViewport = true
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    intersectionObserver.observe(container)

    let currentYaw = stateRef.current.targetYaw
    let currentPitch = stateRef.current.targetPitch
    let currentDist = stateRef.current.targetDist
    let currentTargetY = stateRef.current.targetY
    let currentSwing = 0
    let rafId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!inViewport) return

      const dt = Math.min(clock.getDelta(), 0.05)

      if (stateRef.current.autoRotate && !isDragging) {
        stateRef.current.targetYaw += dt * 0.32
      }

      const damping = Math.min(1, dt * 6)
      currentYaw += (stateRef.current.targetYaw - currentYaw) * damping
      currentPitch += (stateRef.current.targetPitch - currentPitch) * damping
      currentDist += (stateRef.current.targetDist - currentDist) * damping
      currentTargetY += (stateRef.current.targetY - currentTargetY) * damping

      const targetSwing = stateRef.current.isDoorOpen ? -1.12 : 0
      currentSwing += (targetSwing - currentSwing) * Math.min(1, dt * 4.2)
      hingePivot.rotation.y = currentSwing

      camera.position.x = Math.sin(currentYaw) * Math.cos(currentPitch) * currentDist
      camera.position.y = Math.sin(currentPitch) * currentDist + 0.15
      camera.position.z = Math.cos(currentYaw) * Math.cos(currentPitch) * currentDist
      camera.lookAt(0, currentTargetY, 0)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      canvasEl.removeEventListener('pointerdown', onPointerDown)
      canvasEl.removeEventListener('pointermove', onPointerMove)
      canvasEl.removeEventListener('pointerup', onPointerUp)
      canvasEl.removeEventListener('pointercancel', onPointerUp)
      clearAssembly()
      pedestalGeo.dispose()
      pedestalMat.dispose()
      pedestalRingGeo.dispose()
      pedestalRingMat.dispose()
      renderer.dispose()
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl)
      }
    }
  }, [webglReady])

  if (!webglReady) {
    const preset = WOOD_PRESETS[woodFinish]
    return (
      <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[#C9A45C]/25 bg-[#161311] p-8 text-center">
        <div
          className="h-72 w-44 rounded-sm border-[8px] border-[#38251B] shadow-2xl transition-all duration-700"
          style={{
            background: preset.swatchGradient,
            transform: isDoorOpen ? 'perspective(900px) rotateY(-40deg)' : 'perspective(900px) rotateY(0deg)',
          }}
        />
        <p className="mt-5 text-sm text-[#E9E1D5]/80">
          Interactive 2D Architectural Preview ({preset.name}) — WebGL disabled on this device.
        </p>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D Door Model Viewer — Drag to rotate"
    />
  )
}
