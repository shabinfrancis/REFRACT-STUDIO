export type CapabilityId = 'brand-systems' | 'interactive-web' | 'motion-lab'

export interface CapabilitySpec {
  id: CapabilityId
  code: string
  label: string
  surfaceSummary: string
  experimentalCaption: string
  telemetryTag: string
  coordinates: string
}

export const CAPABILITIES: CapabilitySpec[] = [
  {
    id: 'brand-systems',
    code: '01',
    label: 'BRAND SYSTEMS',
    surfaceSummary: 'Typographic architecture, editorial identity & modular design tokens.',
    experimentalCaption: 'Living identity grids that mutate across light, ink, and kinetic screens.',
    telemetryTag: 'GRID // MODULAR-SYS v4.2',
    coordinates: 'LAT 45.5017° N / LON 73.5673° W',
  },
  {
    id: 'interactive-web',
    code: '02',
    label: 'INTERACTIVE WEB',
    surfaceSummary: 'Bespoke front-end craft engineered for tactile speed and zero bloat.',
    experimentalCaption: 'Zero-WebGL spatial illusions built with GPU clip-paths and sharp DOM craft.',
    telemetryTag: 'DOM // CLIP-OPTIC 60FPS',
    coordinates: 'RENDER // ZERO-REFLOW PIPELINE',
  },
  {
    id: 'motion-lab',
    code: '03',
    label: 'MOTION LAB',
    surfaceSummary: 'Weighted physics, choreographed reveals & disciplined interaction curves.',
    experimentalCaption: 'Spring-damped curves (k=220, c=28) tuned to feel physical under every gesture.',
    telemetryTag: 'PHYS // SPRING-DAMPED 220/28',
    coordinates: 'EASE // [0.22, 1.00, 0.36, 1.00]',
  },
]
