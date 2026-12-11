import { motion, useTransform, type MotionValue } from 'framer-motion'

interface ApertureReticleProps {
  smoothX: MotionValue<number>
  smoothY: MotionValue<number>
  smoothRadius: MotionValue<number>
  visible: boolean
}

/**
 * Optical lens ring that traces the exact circular clip-path perimeter,
 * giving tactile visual feedback for the aperture edge without DOM layout thrash.
 */
export function ApertureReticle({
  smoothX,
  smoothY,
  smoothRadius,
  visible,
}: ApertureReticleProps) {
  const diameter = useTransform(smoothRadius, (r) => Math.max(0, r * 2))
  const x = useTransform([smoothX, smoothRadius], ([px, r]) => (px as number) - (r as number))
  const y = useTransform([smoothY, smoothRadius], ([py, r]) => (py as number) - (r as number))

  if (!visible) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        width: diameter,
        height: diameter,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[25] rounded-full border border-[#FF2E88]/70 shadow-[0_0_28px_rgba(255,46,136,0.22)]"
    >
      {/* Subtle inner cyber-lime calibration hairlines at cardinal points */}
      <span className="absolute -top-1.5 left-1/2 h-3 w-px -translate-x-1/2 bg-[#C6FF00]" />
      <span className="absolute -bottom-1.5 left-1/2 h-3 w-px -translate-x-1/2 bg-[#C6FF00]" />
      <span className="absolute top-1/2 -left-1.5 h-px w-3 -translate-y-1/2 bg-[#C6FF00]" />
      <span className="absolute top-1/2 -right-1.5 h-px w-3 -translate-y-1/2 bg-[#C6FF00]" />
    </motion.div>
  )
}
