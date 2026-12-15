import type { RefObject } from 'react'

export interface AmbientJourneyShapesProps {
  readonly ambientLayerRef: RefObject<HTMLDivElement | null>
}

export function AmbientJourneyShapes({
  ambientLayerRef,
}: AmbientJourneyShapesProps) {
  return (
    <div
      ref={ambientLayerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 z-0 w-[160vw] overflow-visible"
    >
      <div
        className="absolute top-[-6%] left-[3vw] h-56 w-56 rounded-[56px] opacity-80 sm:h-80 sm:w-80"
        style={{ backgroundColor: 'var(--canvas-accent-warm)' }}
      />
      <div
        className="absolute bottom-[-8%] left-[16vw] h-40 w-40 rounded-full sm:h-56 sm:w-56"
        style={{ backgroundColor: 'var(--brand-amber)' }}
      />
      <div
        className="absolute top-[18%] left-[42vw] h-64 w-64 rounded-full opacity-85 sm:h-96 sm:w-96"
        style={{ backgroundColor: 'var(--canvas-accent-soft)' }}
      />
      <div
        className="absolute bottom-[8%] left-[74vw] h-48 w-72 rounded-[48px] opacity-80 sm:h-60 sm:w-96"
        style={{ backgroundColor: 'var(--canvas-accent-warm)' }}
      />
      <div
        className="absolute top-[6%] left-[104vw] h-44 w-44 rounded-[44px] sm:h-56 sm:w-56"
        style={{ backgroundColor: 'var(--brand-amber)' }}
      />
      <div
        className="absolute bottom-[-6%] left-[122vw] h-60 w-60 rounded-full opacity-80 sm:h-80 sm:w-80"
        style={{ backgroundColor: 'var(--canvas-accent-soft)' }}
      />
    </div>
  )
}
