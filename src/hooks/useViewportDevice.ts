import { useEffect, useState } from 'react'

export interface ViewportDeviceState {
  readonly isMobileViewport: boolean
  readonly isCompactHeight: boolean
}

function evaluateViewportDevice(): ViewportDeviceState {
  if (typeof window === 'undefined') {
    return {
      isMobileViewport: false,
      isCompactHeight: false,
    }
  }

  const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches
  const isNarrowScreen = window.innerWidth < 768
  const matchesMobileAgent =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    )

  return {
    isMobileViewport:
      (hasCoarsePointer && window.innerWidth < 1024) ||
      isNarrowScreen ||
      matchesMobileAgent,
    isCompactHeight: window.innerHeight < 640,
  }
}

export function useViewportDevice(): ViewportDeviceState {
  const [viewportDevice, setViewportDevice] = useState<ViewportDeviceState>(
    () => evaluateViewportDevice(),
  )

  useEffect(() => {
    const syncViewportState = () => {
      setViewportDevice(evaluateViewportDevice())
    }

    const pointerMediaQuery = window.matchMedia('(pointer: coarse)')

    window.addEventListener('resize', syncViewportState, { passive: true })
    pointerMediaQuery.addEventListener('change', syncViewportState)

    return () => {
      window.removeEventListener('resize', syncViewportState)
      pointerMediaQuery.removeEventListener('change', syncViewportState)
    }
  }, [])

  return viewportDevice
}
