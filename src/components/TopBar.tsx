import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'

interface TopBarProps {
  isXRayMode: boolean
  isProjectOpen: boolean
  onToggleProject: () => void
  onInteractiveHoverChange: (hovering: boolean) => void
  reducedMotion: boolean
  isMobile: boolean
}

function formatStudioTime(date: Date): string {
  return date.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
}

export function TopBar({
  isXRayMode,
  isProjectOpen,
  onToggleProject,
  onInteractiveHoverChange,
  reducedMotion,
  isMobile,
}: TopBarProps) {
  const [timeString, setTimeString] = useState(() => formatStudioTime(new Date()))

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeString(formatStudioTime(new Date()))
    }, 1000)
    return () => window.clearInterval(interval)
  }, [])

  // Subtle magnetic pull for the CTA on desktop
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const magX = useSpring(rawX, { stiffness: 300, damping: 22, mass: 0.4 })
  const magY = useSpring(rawY, { stiffness: 300, damping: 22, mass: 0.4 })

  const handleCtaMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || isMobile) return
    const rect = e.currentTarget.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    rawX.set(offsetX * 0.22)
    rawY.set(offsetY * 0.28)
  }

  const handleCtaLeave = () => {
    rawX.set(0)
    rawY.set(0)
    onInteractiveHoverChange(false)
  }

  return (
    <motion.header
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reducedMotion
          ? { duration: 0.15 }
          : { duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }
      }
      className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-4 sm:px-8 sm:pt-6 lg:px-14"
    >
      {/* Left: Brand Wordmark */}
      <div className="pointer-events-auto flex items-center gap-2.5">
        <span
          className={`font-experimental text-sm font-bold tracking-[0.14em] uppercase transition-colors duration-300 sm:text-base ${
            isXRayMode ? 'text-white' : 'text-[#121212]'
          }`}
        >
          REFRACT<sup className="ml-0.5 text-[0.65em] font-medium">®</sup> STUDIO
        </span>
      </div>

      {/* Center: Studio Status & Mode Indicator */}
      <div
        className={`pointer-events-auto hidden items-center gap-3 rounded-full border px-3.5 py-1.5 backdrop-blur-md transition-colors duration-300 md:flex ${
          isXRayMode
            ? 'border-white/15 bg-[#0A0618]/70 text-white/85'
            : 'border-[#121212]/12 bg-[#F7F5F0]/75 text-[#121212]'
        }`}
      >
        <span className="flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] uppercase">
          <span
            className={`h-2 w-2 rounded-full ${
              isXRayMode
                ? 'bg-[#C6FF00] shadow-[0_0_8px_#C6FF00]'
                : 'bg-[#121212] animate-pulse-subtle'
            }`}
          />
          <span>STUDIO ONLINE</span>
        </span>
        <span className={isXRayMode ? 'text-white/25' : 'text-[#121212]/25'}>|</span>
        <span
          className={`text-[11px] tracking-[0.06em] tabular-nums ${
            isXRayMode ? 'text-white/65' : 'text-[#6E6B64]'
          }`}
        >
          {timeString}
        </span>
        <span className={isXRayMode ? 'text-white/25' : 'text-[#121212]/25'}>|</span>
        <span
          className={`text-[11px] font-medium tracking-[0.1em] uppercase ${
            isXRayMode ? 'text-[#FF2E88]' : 'text-[#121212]'
          }`}
        >
          MODE: {isXRayMode ? 'X-RAY' : 'SURFACE'}
        </span>
      </div>

      {/* Right: Compact Magnetic CTA */}
      <motion.button
        type="button"
        style={reducedMotion || isMobile ? undefined : { x: magX, y: magY }}
        onMouseMove={handleCtaMove}
        onMouseEnter={() => onInteractiveHoverChange(true)}
        onMouseLeave={handleCtaLeave}
        onClick={onToggleProject}
        aria-expanded={isProjectOpen}
        aria-controls="project-brief-popover"
        className={`refract-focus pointer-events-auto group flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors duration-200 sm:px-4 sm:py-2.5 ${
          isXRayMode
            ? 'border-[#C6FF00] bg-[#C6FF00] text-[#0A0618] hover:bg-[#FF2E88] hover:border-[#FF2E88] hover:text-white'
            : 'border-[#121212] bg-[#121212] text-[#F7F5F0] hover:border-[#FF2E88] hover:bg-[#FF2E88] hover:text-white'
        }`}
      >
        <span>START A PROJECT</span>
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </motion.button>
    </motion.header>
  )
}
