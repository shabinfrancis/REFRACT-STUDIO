import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { ApertureReticle } from './components/ApertureReticle'
import { CommandDock } from './components/CommandDock'
import { HeroStage } from './components/HeroStage'
import { ProjectPopover } from './components/ProjectPopover'
import { TopBar } from './components/TopBar'
import { CAPABILITIES, type CapabilityId } from './data/capabilities'

const POINTER_SPRING = { stiffness: 220, damping: 28, mass: 0.5 }
const RADIUS_SPRING = { stiffness: 240, damping: 28, mass: 0.55 }

export function App() {
  const prefersReducedMotion = Boolean(useReducedMotion())

  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }))

  const isMobile = viewport.width < 768
  const isTablet = viewport.width >= 768 && viewport.width < 1024

  const [activeCapabilityId, setActiveCapabilityId] =
    useState<CapabilityId>('brand-systems')
  const [isXRayLocked, setIsXRayLocked] = useState(false)
  const [isHoldingCanvas, setIsHoldingCanvas] = useState(false)
  const [hasPointerMoved, setHasPointerMoved] = useState(false)
  const [isHoveringHeadline, setIsHoveringHeadline] = useState(false)
  const [isHoveringControl, setIsHoveringControl] = useState(false)
  const [isProjectOpen, setIsProjectOpen] = useState(false)

  const xrayButtonRef = useRef<HTMLButtonElement>(null)

  const activeCapability =
    CAPABILITIES.find((c) => c.id === activeCapabilityId) ?? CAPABILITIES[0]

  const isFullExperimental = isXRayLocked || isHoldingCanvas

  // Track viewport size for responsive behavior and full-screen aperture radius
  useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Release press-and-hold even if pointer is released outside hero
  useEffect(() => {
    if (!isHoldingCanvas) return
    const handlePointerUp = () => setIsHoldingCanvas(false)
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerUp)
    return () => {
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
    }
  }, [isHoldingCanvas])

  // Zero-re-render pointer & aperture motion values
  const rawX = useMotionValue(viewport.width * 0.7)
  const rawY = useMotionValue(viewport.height * 0.45)
  const rawRadius = useMotionValue(0)

  const smoothX = useSpring(rawX, POINTER_SPRING)
  const smoothY = useSpring(rawY, POINTER_SPRING)
  const smoothRadius = useSpring(rawRadius, RADIUS_SPRING)

  const clipPath = useMotionTemplate`circle(${smoothRadius}px at ${smoothX}px ${smoothY}px)`

  // Compute target aperture radius cleanly without React state thrash
  useEffect(() => {
    if (prefersReducedMotion) {
      rawRadius.set(0)
      return
    }

    const fullViewportRadius = Math.hypot(viewport.width, viewport.height) * 1.08

    if (isXRayLocked || isHoldingCanvas) {
      rawRadius.set(fullViewportRadius)
      return
    }

    if (isMobile) {
      rawRadius.set(0)
      return
    }

    if (isHoveringHeadline || isHoveringControl) {
      rawRadius.set(isTablet ? 225 : 290)
      return
    }

    if (hasPointerMoved) {
      rawRadius.set(32)
      return
    }

    rawRadius.set(0)
  }, [
    prefersReducedMotion,
    viewport.width,
    viewport.height,
    isXRayLocked,
    isHoldingCanvas,
    isMobile,
    isTablet,
    isHoveringHeadline,
    isHoveringControl,
    hasPointerMoved,
    rawRadius,
  ])

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (isMobile || prefersReducedMotion) return
      // On tablet, track pointer when dragging/touching or using mouse
      if (isTablet && e.pointerType === 'touch' && e.buttons === 0) return

      if (!hasPointerMoved) {
        // Snap origin cleanly on first movement so lens opens right under cursor
        rawX.jump(e.clientX)
        rawY.jump(e.clientY)
        smoothX.jump(e.clientX)
        smoothY.jump(e.clientY)
        setHasPointerMoved(true)
      } else {
        rawX.set(e.clientX)
        rawY.set(e.clientY)
      }
    },
    [isMobile, isTablet, prefersReducedMotion, hasPointerMoved, rawX, rawY, smoothX, smoothY],
  )

  const handlePointerDown = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (isMobile || prefersReducedMotion) return
      // Allow normal clicks on interactive UI controls without triggering canvas hold
      const target = e.target as HTMLElement
      if (target.closest('button, a, [role="dialog"], header, nav')) return

      rawX.jump(e.clientX)
      rawY.jump(e.clientY)
      smoothX.jump(e.clientX)
      smoothY.jump(e.clientY)
      setHasPointerMoved(true)
      setIsHoldingCanvas(true)
    },
    [isMobile, prefersReducedMotion, rawX, rawY, smoothX, smoothY],
  )

  const handlePointerLeave = useCallback(() => {
    if (isMobile || isXRayLocked || isHoldingCanvas) return
    setHasPointerMoved(false)
    setIsHoveringHeadline(false)
  }, [isMobile, isXRayLocked, isHoldingCanvas])

  const handleToggleXRay = useCallback(() => {
    // On mobile (or keyboard toggle), radiate circular clip-path from the X-RAY button
    if (!prefersReducedMotion && xrayButtonRef.current && (isMobile || !hasPointerMoved)) {
      const rect = xrayButtonRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      rawX.jump(cx)
      rawY.jump(cy)
      smoothX.jump(cx)
      smoothY.jump(cy)
    }
    setIsXRayLocked((prev) => !prev)
  }, [prefersReducedMotion, isMobile, hasPointerMoved, rawX, rawY, smoothX, smoothY])

  return (
    <main
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerLeave={handlePointerLeave}
      className="relative h-svh w-full overflow-hidden bg-[#F7F5F0]"
    >
      {/* LAYER 1 — SURFACE REALITY (Luxury Editorial Monograph) */}
      <HeroStage
        variant="surface"
        activeCapability={activeCapability}
        isHiddenFromScreenReader={isFullExperimental}
        onStageHoverChange={isMobile ? undefined : setIsHoveringHeadline}
        reducedMotion={prefersReducedMotion}
        isMobile={isMobile}
      />

      {/* LAYER 2 — EXPERIMENTAL REALITY (Clipped by Optical Aperture) */}
      <motion.div
        aria-hidden={!isFullExperimental}
        style={
          prefersReducedMotion
            ? undefined
            : {
                clipPath,
                WebkitClipPath: clipPath,
                willChange: 'clip-path',
              }
        }
        animate={
          prefersReducedMotion
            ? { opacity: isFullExperimental ? 1 : 0 }
            : undefined
        }
        transition={prefersReducedMotion ? { duration: 0.25 } : undefined}
        className="pointer-events-none absolute inset-0 z-20"
      >
        <HeroStage
          variant="experimental"
          activeCapability={activeCapability}
          isHiddenFromScreenReader={!isFullExperimental}
          reducedMotion={prefersReducedMotion}
          isMobile={isMobile}
          smoothX={smoothX}
          smoothY={smoothY}
          viewportWidth={viewport.width}
          viewportHeight={viewport.height}
        />
      </motion.div>

      {/* OPTICAL LENS RETICLE RING (Desktop / Tablet Active Pointer) */}
      <ApertureReticle
        smoothX={smoothX}
        smoothY={smoothY}
        smoothRadius={smoothRadius}
        visible={!prefersReducedMotion && !isMobile && !isFullExperimental && hasPointerMoved}
      />

      {/* TOP UTILITY BAR */}
      <TopBar
        isXRayMode={isFullExperimental}
        isProjectOpen={isProjectOpen}
        onToggleProject={() => setIsProjectOpen((prev) => !prev)}
        onInteractiveHoverChange={isMobile ? () => {} : setIsHoveringControl}
        reducedMotion={prefersReducedMotion}
        isMobile={isMobile}
      />

      {/* STUDIO COMMISSION POPOVER */}
      <ProjectPopover
        open={isProjectOpen}
        onClose={() => setIsProjectOpen(false)}
        activeCapability={activeCapability}
        isXRayMode={isFullExperimental}
        reducedMotion={prefersReducedMotion}
      />

      {/* FLOATING BOTTOM COMMAND DOCK */}
      <CommandDock
        ref={xrayButtonRef}
        activeCapability={activeCapabilityId}
        onSelectCapability={setActiveCapabilityId}
        onCapabilityHoverChange={isMobile ? () => {} : setIsHoveringControl}
        isXRayMode={isFullExperimental}
        onToggleXRay={handleToggleXRay}
        smoothX={smoothX}
        smoothY={smoothY}
        reducedMotion={prefersReducedMotion}
        isMobile={isMobile}
        isTablet={isTablet}
      />
    </main>
  )
}

export default App
