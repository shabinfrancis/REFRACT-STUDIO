import { motion, useMotionValueEvent, type MotionValue } from 'framer-motion'
import { Eye, Scan } from 'lucide-react'
import { forwardRef, useRef } from 'react'
import { CAPABILITIES, type CapabilityId } from '../data/capabilities'

interface CommandDockProps {
  activeCapability: CapabilityId
  onSelectCapability: (id: CapabilityId) => void
  onCapabilityHoverChange: (hovering: boolean) => void
  isXRayMode: boolean
  onToggleXRay: () => void
  smoothX: MotionValue<number>
  smoothY: MotionValue<number>
  reducedMotion: boolean
  isMobile: boolean
  isTablet: boolean
}

function CoordinateReadout({
  smoothX,
  smoothY,
  isXRayMode,
}: {
  smoothX: MotionValue<number>
  smoothY: MotionValue<number>
  isXRayMode: boolean
}) {
  const xRef = useRef<HTMLSpanElement>(null)
  const yRef = useRef<HTMLSpanElement>(null)

  useMotionValueEvent(smoothX, 'change', (latest) => {
    if (xRef.current) {
      xRef.current.textContent = String(Math.max(0, Math.round(latest))).padStart(4, '0')
    }
  })

  useMotionValueEvent(smoothY, 'change', (latest) => {
    if (yRef.current) {
      yRef.current.textContent = String(Math.max(0, Math.round(latest))).padStart(4, '0')
    }
  })

  return (
    <div
      aria-hidden="true"
      className={`hidden items-center gap-1.5 border-l pl-3 text-[11px] tracking-[0.08em] tabular-nums lg:flex ${
        isXRayMode ? 'border-white/15 text-[#C6FF00]' : 'border-[#121212]/12 text-[#6E6B64]'
      }`}
    >
      <span>X:</span>
      <span ref={xRef} className={isXRayMode ? 'text-white' : 'text-[#121212]'}>
        0000
      </span>
      <span className="opacity-40">/</span>
      <span>Y:</span>
      <span ref={yRef} className={isXRayMode ? 'text-white' : 'text-[#121212]'}>
        0000
      </span>
    </div>
  )
}

export const CommandDock = forwardRef<HTMLButtonElement, CommandDockProps>(
  function CommandDock(
    {
      activeCapability,
      onSelectCapability,
      onCapabilityHoverChange,
      isXRayMode,
      onToggleXRay,
      smoothX,
      smoothY,
      reducedMotion,
      isMobile,
      isTablet,
    },
    xrayButtonRef,
  ) {
    return (
      <motion.nav
        aria-label="Hero studio controls"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reducedMotion
            ? { duration: 0.15 }
            : { duration: 0.65, delay: 0.48, ease: [0.22, 1, 0.36, 1] }
        }
        className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-3 sm:bottom-6 sm:px-6"
      >
        <div
          className={`pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-2 rounded-2xl border p-1.5 shadow-lg backdrop-blur-md transition-colors duration-300 sm:flex-nowrap sm:gap-2.5 sm:rounded-full sm:px-3 sm:py-2 ${
            isXRayMode
              ? 'border-white/18 bg-[#0A0618]/80 shadow-[0_12px_40px_rgba(255,46,136,0.18)]'
              : 'border-[#121212]/12 bg-[#F7F5F0]/85 shadow-[0_12px_36px_rgba(18,18,18,0.08)]'
          }`}
        >
          {/* Capability Spotlight Pills */}
          <div
            role="group"
            aria-label="Studio capabilities"
            className="flex flex-wrap items-center justify-center gap-1"
          >
            {CAPABILITIES.map((cap) => {
              const isSelected = cap.id === activeCapability
              return (
                <button
                  key={cap.id}
                  type="button"
                  aria-pressed={isSelected}
                  onMouseEnter={() => {
                    onSelectCapability(cap.id)
                    onCapabilityHoverChange(true)
                  }}
                  onMouseLeave={() => onCapabilityHoverChange(false)}
                  onClick={() => onSelectCapability(cap.id)}
                  className={`refract-focus cursor-pointer rounded-full px-2.5 py-1.5 text-[10px] font-medium tracking-[0.09em] whitespace-nowrap uppercase transition-all duration-200 sm:px-3 sm:text-[11px] ${
                    isSelected
                      ? isXRayMode
                        ? 'bg-[#FF2E88] text-white shadow-[0_0_16px_rgba(255,46,136,0.45)]'
                        : 'bg-[#121212] text-[#F7F5F0]'
                      : isXRayMode
                        ? 'text-white/70 hover:bg-white/10 hover:text-white'
                        : 'text-[#6E6B64] hover:bg-[#121212]/6 hover:text-[#121212]'
                  }`}
                >
                  {cap.label}
                </button>
              )
            })}
          </div>

          {/* Live Cursor Coordinate Readout (Desktop) */}
          <CoordinateReadout smoothX={smoothX} smoothY={smoothY} isXRayMode={isXRayMode} />

          {/* Accessible Full-Reality X-RAY Toggle */}
          <button
            ref={xrayButtonRef}
            type="button"
            aria-pressed={isXRayMode}
            onMouseEnter={() => onCapabilityHoverChange(true)}
            onMouseLeave={() => onCapabilityHoverChange(false)}
            onClick={onToggleXRay}
            className={`refract-focus flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[10px] font-medium tracking-[0.1em] whitespace-nowrap uppercase transition-all duration-200 sm:px-4 sm:text-[11px] ${
              isXRayMode
                ? 'border-[#C6FF00] bg-[#C6FF00] text-[#0A0618] shadow-[0_0_18px_rgba(198,255,0,0.4)]'
                : isMobile
                  ? 'animate-pulse-subtle border-[#FF2E88]/70 bg-[#FF2E88] text-white shadow-[0_0_20px_rgba(255,46,136,0.35)]'
                  : 'border-[#121212]/20 bg-white/80 text-[#121212] hover:border-[#FF2E88] hover:text-[#FF2E88]'
            }`}
          >
            {isXRayMode ? <Eye className="h-3.5 w-3.5" /> : <Scan className="h-3.5 w-3.5" />}
            <span>
              {isMobile
                ? isXRayMode
                  ? 'EXIT X-RAY'
                  : 'TAP TO REVEAL X-RAY'
                : isTablet
                  ? isXRayMode
                    ? 'X-RAY: ON'
                    : 'X-RAY: OFF'
                  : isXRayMode
                    ? 'X-RAY: ACTIVE'
                    : 'X-RAY'}
            </span>
            {!isMobile && !isTablet && !isXRayMode && (
              <span className="hidden text-[9px] opacity-55 xl:inline">· HOLD OR CLICK</span>
            )}
          </button>
        </div>
      </motion.nav>
    )
  },
)
