import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { CapabilitySpec } from '../data/capabilities'

interface ProjectPopoverProps {
  open: boolean
  onClose: () => void
  activeCapability: CapabilitySpec
  isXRayMode: boolean
  reducedMotion: boolean
}

export function ProjectPopover({
  open,
  onClose,
  activeCapability,
  isXRayMode,
  reducedMotion,
}: ProjectPopoverProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@refract.studio')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          id="project-brief-popover"
          role="dialog"
          aria-label="Start a project with REFRACT Studio"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed top-18 right-4 z-40 w-[min(92vw,340px)] rounded-2xl border p-5 shadow-2xl backdrop-blur-xl sm:top-20 sm:right-8 lg:right-14 ${
            isXRayMode
              ? 'border-white/18 bg-[#0A0618]/92 text-white'
              : 'border-[#121212]/12 bg-[#F7F5F0]/95 text-[#121212]'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p
                className={`text-[10px] tracking-[0.14em] uppercase ${
                  isXRayMode ? 'text-[#C6FF00]' : 'text-[#6E6B64]'
                }`}
              >
                COMMISSION BRIEF // Q1 2027
              </p>
              <h2 className="font-editorial mt-1 text-2xl font-medium italic">
                Initiate a collaboration
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project dialog"
              className={`refract-focus cursor-pointer rounded-full p-1.5 transition-colors ${
                isXRayMode ? 'hover:bg-white/10' : 'hover:bg-[#121212]/8'
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p
            className={`mt-3 text-xs leading-relaxed ${
              isXRayMode ? 'text-white/75' : 'text-[#6E6B64]'
            }`}
          >
            Selected focus:{' '}
            <span className={isXRayMode ? 'text-[#FF2E88] font-medium' : 'text-[#121212] font-medium'}>
              {activeCapability.label}
            </span>
            . Taking two select commissions per quarter.
          </p>

          <div className="mt-4 flex items-center gap-2">
            <a
              href={`mailto:hello@refract.studio?subject=${encodeURIComponent(
                `REFRACT® Inquiry — ${activeCapability.label}`,
              )}`}
              className={`refract-focus flex-1 rounded-full px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.1em] uppercase transition-colors ${
                isXRayMode
                  ? 'bg-[#FF2E88] text-white hover:bg-[#C6FF00] hover:text-[#0A0618]'
                  : 'bg-[#121212] text-[#F7F5F0] hover:bg-[#FF2E88] hover:text-white'
              }`}
            >
              hello@refract.studio
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy studio email"
              className={`refract-focus flex cursor-pointer items-center justify-center rounded-full border p-2.5 transition-colors ${
                isXRayMode
                  ? 'border-white/20 hover:border-[#C6FF00] hover:text-[#C6FF00]'
                  : 'border-[#121212]/15 hover:border-[#121212]'
              }`}
            >
              {copied ? <Check className="h-4 w-4 text-[#C6FF00]" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
