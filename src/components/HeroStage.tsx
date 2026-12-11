import { motion, type MotionValue } from 'framer-motion'
import type { CapabilitySpec } from '../data/capabilities'
import { WireframeDepth } from './WireframeDepth'

interface HeroStageProps {
  variant: 'surface' | 'experimental'
  activeCapability: CapabilitySpec
  isHiddenFromScreenReader: boolean
  onStageHoverChange?: (hovering: boolean) => void
  reducedMotion: boolean
  isMobile: boolean
  smoothX?: MotionValue<number>
  smoothY?: MotionValue<number>
  viewportWidth?: number
  viewportHeight?: number
}

const ENTRANCE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function HeroStage({
  variant,
  activeCapability,
  isHiddenFromScreenReader,
  onStageHoverChange,
  reducedMotion,
  isMobile,
  smoothX,
  smoothY,
  viewportWidth = 1440,
  viewportHeight = 900,
}: HeroStageProps) {
  const isExperimental = variant === 'experimental'

  const revealInitial = reducedMotion ? { opacity: 1, y: '0%' } : { y: '105%' }
  const revealAnimate = reducedMotion ? { opacity: 1, y: '0%' } : { y: '0%' }

  return (
    <div
      aria-hidden={isHiddenFromScreenReader}
      className={`absolute inset-0 flex flex-col justify-between px-4 pt-20 pb-28 select-none sm:px-8 sm:pt-24 sm:pb-32 lg:px-14 lg:pt-28 lg:pb-32 ${
        isExperimental
          ? 'bg-[#0A0618] text-white'
          : 'bg-[#F7F5F0] bg-surface-grid text-[#121212]'
      }`}
    >
      {/* Ambient Background & Depth Layer */}
      {isExperimental && smoothX && smoothY ? (
        <WireframeDepth
          activeCapability={activeCapability.id}
          smoothX={smoothX}
          smoothY={smoothY}
          viewportWidth={viewportWidth}
          viewportHeight={viewportHeight}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      ) : (
        /* Surface Layer delicate architectural registration marks */
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-6 hidden h-px w-6 bg-[#121212]/15 lg:block" />
          <div className="absolute top-1/2 right-6 hidden h-px w-6 bg-[#121212]/15 lg:block" />
          <svg
            className="absolute inset-0 h-full w-full opacity-40"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <g stroke="#6E6B64" strokeOpacity="0.28" strokeWidth="1">
              <path d="M48 76V48H76" />
              <path d="M1392 76V48H1364" />
              <path d="M48 824V852H76" />
              <path d="M1392 824V852H1364" />
            </g>
          </svg>
        </div>
      )}

      {/* Top Spacer Anchor (for mobile status badge cleanly aligned under top bar) */}
      <div className="relative z-10 flex items-center justify-between">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center gap-2.5"
        >
          <span
            className={`text-[10px] font-medium tracking-[0.16em] uppercase sm:text-[11px] ${
              isExperimental ? 'text-[#C6FF00]' : 'text-[#6E6B64]'
            }`}
          >
            {isExperimental
              ? '01 / X-RAY — EXPERIMENTAL LAB'
              : '01 / MONOGRAPH — EDITORIAL CRAFT'}
          </span>
        </motion.div>

        <motion.span
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className={`hidden text-[10px] tracking-[0.14em] uppercase sm:inline-block sm:text-[11px] ${
            isExperimental ? 'text-[#FF2E88]' : 'text-[#6E6B64]'
          }`}
        >
          {isExperimental ? activeCapability.telemetryTag : `FOCUS // ${activeCapability.label}`}
        </motion.span>
      </div>

      {/* Central Typographic Stage */}
      <div
        onMouseEnter={onStageHoverChange ? () => onStageHoverChange(true) : undefined}
        onMouseLeave={onStageHoverChange ? () => onStageHoverChange(false) : undefined}
        className={`relative z-10 my-auto max-w-[1140px] ${
          !isExperimental ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <h1 className="m-0">
          {isExperimental ? (
            <span className="font-experimental block text-[clamp(2.05rem,5.3vw,4.75rem)] leading-[1.01] font-bold tracking-[-0.035em] text-white">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={revealInitial}
                  animate={revealAnimate}
                  transition={{ duration: 0.8, ease: ENTRANCE_EASE }}
                  className="block"
                >
                  Fearless{' '}
                  <span className="text-[#FF2E88]">experiments</span>
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={revealInitial}
                  animate={revealAnimate}
                  transition={{ duration: 0.8, delay: 0.08, ease: ENTRANCE_EASE }}
                  className="block"
                >
                  that break{' '}
                  <span className="underline decoration-[#C6FF00] decoration-2 underline-offset-8">
                    boring grids.
                  </span>
                </motion.span>
              </span>
            </span>
          ) : (
            <span className="font-editorial block text-[clamp(2.45rem,6.4vw,5.75rem)] leading-[0.96] font-normal tracking-[-0.025em] text-[#121212]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={revealInitial}
                  animate={revealAnimate}
                  transition={{ duration: 0.8, ease: ENTRANCE_EASE }}
                  className="block"
                >
                  Quiet precision for
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={revealInitial}
                  animate={revealAnimate}
                  transition={{ duration: 0.8, delay: 0.08, ease: ENTRANCE_EASE }}
                  className="block"
                >
                  <em className="font-medium italic">enduring</em> digital brands.
                </motion.span>
              </span>
            </span>
          )}
        </h1>
      </div>

      {/* Bottom Stage Row: Supporting Subcopy (bottom-left) + Capability Spotlight (bottom-right) */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.42, ease: ENTRANCE_EASE }}
        className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        {/* Supporting Subcopy (bottom-left of stage) */}
        <div className="max-w-md">
          <p
            className={`text-xs leading-relaxed sm:text-sm ${
              isExperimental
                ? 'font-experimental font-medium text-white/90'
                : 'font-editorial text-[1.05rem] leading-snug text-[#6E6B64] sm:text-[1.22rem]'
            }`}
          >
            {isExperimental
              ? 'We prototype fast, bend CSS, and ship unforgettable web.'
              : 'Independent design & creative engineering studio.'}
          </p>
        </div>

        {/* Capability Spotlight Micro-Caption */}
        <div
          className={`max-w-sm border-l pl-3.5 transition-colors duration-200 ${
            isExperimental ? 'border-[#C6FF00]' : 'border-[#121212]/20'
          }`}
        >
          <div className="flex items-center gap-2 text-[10px] tracking-[0.14em] uppercase">
            <span className={isExperimental ? 'text-[#FF2E88] font-medium' : 'text-[#121212] font-medium'}>
              {activeCapability.code} / {activeCapability.label}
            </span>
            <span className={isExperimental ? 'text-[#C6FF00]' : 'hidden'}>
              {isExperimental ? '● LIVE' : ''}
            </span>
          </div>
          <p
            className={`mt-1 text-[11px] leading-relaxed sm:text-xs ${
              isExperimental ? 'text-white/75' : 'text-[#6E6B64]'
            }`}
          >
            {isExperimental ? activeCapability.experimentalCaption : activeCapability.surfaceSummary}
          </p>
          {isExperimental && (
            <p className="mt-1 text-[10px] tracking-[0.08em] text-[#C6FF00]/80 uppercase">
              {activeCapability.coordinates}
            </p>
          )}
        </div>
      </motion.div>
    </div>
  )
}
