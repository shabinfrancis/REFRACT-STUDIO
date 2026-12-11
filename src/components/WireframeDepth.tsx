import { motion, useTransform, type MotionValue } from 'framer-motion'
import type { CapabilityId } from '../data/capabilities'

interface WireframeDepthProps {
  activeCapability: CapabilityId
  smoothX: MotionValue<number>
  smoothY: MotionValue<number>
  viewportWidth: number
  viewportHeight: number
  reducedMotion: boolean
  isMobile: boolean
}

/**
 * Lightweight inline SVG architectural wireframe and coordinate depth layer
 * revealed inside the Experimental Layer. Uses GPU transform parallax (2-6px)
 * with zero WebGL or heavy asset overhead.
 */
export function WireframeDepth({
  activeCapability,
  smoothX,
  smoothY,
  viewportWidth,
  viewportHeight,
  reducedMotion,
  isMobile,
}: WireframeDepthProps) {
  const enableParallax = !reducedMotion && !isMobile

  // Subtle 2-6px pointer parallax micro-shifts for layered spatial depth
  const ringShiftX = useTransform(smoothX, [0, Math.max(viewportWidth, 1)], [-5, 5])
  const ringShiftY = useTransform(smoothY, [0, Math.max(viewportHeight, 1)], [-5, 5])
  const gridShiftX = useTransform(smoothX, [0, Math.max(viewportWidth, 1)], [3, -3])
  const gridShiftY = useTransform(smoothY, [0, Math.max(viewportHeight, 1)], [3, -3])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Coordinate grid & subtle optical dot matrix */}
      <motion.div
        style={enableParallax ? { x: gridShiftX, y: gridShiftY } : undefined}
        className="absolute -inset-4 bg-lens-grid bg-lens-dots opacity-85"
      />

      {/* Ambient radial ultraviolet glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 65% 42%, rgba(255, 46, 136, 0.16) 0%, rgba(198, 255, 0, 0.06) 36%, rgba(10, 6, 24, 0) 68%)',
        }}
      />

      {/* Delicate corner registration crosshairs */}
      <svg
        className="absolute inset-0 h-full w-full opacity-55"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Diagonal registration hairlines */}
        <line
          x1="0"
          y1="900"
          x2="1440"
          y2="0"
          stroke="#FF2E88"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <line
          x1="0"
          y1="0"
          x2="1440"
          y2="900"
          stroke="#C6FF00"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="2 10"
        />

        {/* Registration corner fiducials */}
        <g stroke="#C6FF00" strokeOpacity="0.55" strokeWidth="1.2">
          <path d="M48 76V48H76" />
          <path d="M1392 76V48H1364" />
          <path d="M48 824V852H76" />
          <path d="M1392 824V852H1364" />
        </g>

        {/* Precision axis ticks */}
        <g stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1">
          <line x1="720" y1="24" x2="720" y2="48" />
          <line x1="720" y1="852" x2="720" y2="876" />
          <line x1="24" y1="450" x2="48" y2="450" />
          <line x1="1392" y1="450" x2="1416" y2="450" />
        </g>
      </svg>

      {/* Parallax Architectural Wireframe Rings + Capability Geometry */}
      <motion.div
        style={enableParallax ? { x: ringShiftX, y: ringShiftY } : undefined}
        className="absolute inset-0 flex items-center justify-center"
      >
        <svg
          className="h-[min(86vw,680px)] w-[min(86vw,680px)] opacity-90"
          viewBox="0 0 600 600"
          fill="none"
        >
          {/* Outer optical ring */}
          <circle
            cx="300"
            cy="300"
            r="268"
            stroke="#FF2E88"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          {/* Middle precision ring */}
          <circle
            cx="300"
            cy="300"
            r="204"
            stroke="#FFFFFF"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          {/* Inner cyber-lime ring */}
          <circle
            cx="300"
            cy="300"
            r="132"
            stroke="#C6FF00"
            strokeOpacity="0.34"
            strokeWidth="1"
            strokeDasharray="10 6"
          />

          {/* Cardinal optical ticks */}
          <g stroke="#FF2E88" strokeOpacity="0.55" strokeWidth="1.2">
            <line x1="300" y1="20" x2="300" y2="42" />
            <line x1="300" y1="558" x2="300" y2="580" />
            <line x1="20" y1="300" x2="42" y2="300" />
            <line x1="558" y1="300" x2="580" y2="300" />
          </g>

          {/* Capability-specific wireframe geometry */}
          {activeCapability === 'brand-systems' && (
            <g>
              <rect
                x="170"
                y="170"
                width="260"
                height="260"
                stroke="#C6FF00"
                strokeOpacity="0.48"
                strokeWidth="1.2"
              />
              <rect
                x="210"
                y="130"
                width="180"
                height="340"
                stroke="#FF2E88"
                strokeOpacity="0.45"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <line
                x1="170"
                y1="300"
                x2="430"
                y2="300"
                stroke="#FFFFFF"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <line
                x1="300"
                y1="170"
                x2="300"
                y2="430"
                stroke="#FFFFFF"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <circle cx="170" cy="170" r="3.5" fill="#C6FF00" />
              <circle cx="430" cy="170" r="3.5" fill="#FF2E88" />
              <circle cx="170" cy="430" r="3.5" fill="#FF2E88" />
              <circle cx="430" cy="430" r="3.5" fill="#C6FF00" />
            </g>
          )}

          {activeCapability === 'interactive-web' && (
            <g>
              <polygon
                points="300,115 460,208 460,392 300,485 140,392 140,208"
                stroke="#C6FF00"
                strokeOpacity="0.48"
                strokeWidth="1.2"
              />
              <polygon
                points="300,165 416,232 416,368 300,435 184,368 184,232"
                stroke="#FF2E88"
                strokeOpacity="0.52"
                strokeWidth="1"
                strokeDasharray="5 5"
              />
              <line
                x1="140"
                y1="208"
                x2="460"
                y2="392"
                stroke="#FFFFFF"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
              <line
                x1="460"
                y1="208"
                x2="140"
                y2="392"
                stroke="#FFFFFF"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
              <circle cx="300" cy="115" r="4" fill="#C6FF00" />
              <circle cx="460" cy="392" r="4" fill="#FF2E88" />
              <circle cx="140" cy="392" r="4" fill="#FF2E88" />
            </g>
          )}

          {activeCapability === 'motion-lab' && (
            <g>
              {/* Harmonic Lissajous / Bezier wave wireframe */}
              <path
                d="M110 300 C170 150, 250 150, 300 300 C350 450, 430 450, 490 300"
                stroke="#C6FF00"
                strokeOpacity="0.65"
                strokeWidth="1.5"
              />
              <path
                d="M110 300 C170 450, 250 450, 300 300 C350 150, 430 150, 490 300"
                stroke="#FF2E88"
                strokeOpacity="0.55"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              {/* Control handle vectors */}
              <line
                x1="110"
                y1="300"
                x2="170"
                y2="150"
                stroke="#FFFFFF"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <line
                x1="490"
                y1="300"
                x2="430"
                y2="450"
                stroke="#FFFFFF"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <circle cx="170" cy="150" r="4" fill="#C6FF00" />
              <circle cx="430" cy="450" r="4" fill="#FF2E88" />
              <circle cx="300" cy="300" r="5" stroke="#FFFFFF" strokeWidth="1.2" fill="#0A0618" />
            </g>
          )}
        </svg>
      </motion.div>
    </div>
  )
}
