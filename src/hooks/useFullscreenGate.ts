import { useCallback, useEffect, useState } from 'react'

export interface FullscreenGateState {
  readonly isFullscreenActive: boolean
  readonly isNavigationLocked: boolean
  readonly fullscreenErrorNotice: string | null
  readonly canBypassFallback: boolean
  readonly requestBrowserFullscreen: () => Promise<void>
  readonly unlockFallbackView: () => void
}

function readBrowserFullscreenFlag(): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return false
  }

  const hasFullscreenElement = Boolean(document.fullscreenElement)
  const matchesFullscreenDisplay = window.matchMedia(
    '(display-mode: fullscreen)',
  ).matches

  return hasFullscreenElement || matchesFullscreenDisplay
}

export function useFullscreenGate(
  isMobileViewport: boolean,
): FullscreenGateState {
  const [isFullscreenActive, setIsFullscreenActive] = useState<boolean>(() =>
    readBrowserFullscreenFlag(),
  )
  const [fullscreenErrorNotice, setFullscreenErrorNotice] = useState<
    string | null
  >(null)
  const [canBypassFallback, setCanBypassFallback] = useState<boolean>(false)
  const [hasBypassedUnsupported, setHasBypassedUnsupported] =
    useState<boolean>(false)

  useEffect(() => {
    const syncFullscreenStatus = () => {
      const currentFullscreenFlag = readBrowserFullscreenFlag()
      setIsFullscreenActive(currentFullscreenFlag)

      if (currentFullscreenFlag) {
        setFullscreenErrorNotice(null)
        setHasBypassedUnsupported(false)
      }
    }

    const displayModeQuery = window.matchMedia('(display-mode: fullscreen)')

    document.addEventListener('fullscreenchange', syncFullscreenStatus)
    displayModeQuery.addEventListener('change', syncFullscreenStatus)
    window.addEventListener('resize', syncFullscreenStatus, { passive: true })

    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreenStatus)
      displayModeQuery.removeEventListener('change', syncFullscreenStatus)
      window.removeEventListener('resize', syncFullscreenStatus)
    }
  }, [])

  const requestBrowserFullscreen = useCallback(async () => {
    setFullscreenErrorNotice(null)

    const rootElement = document.documentElement

    if (!document.fullscreenEnabled || !rootElement.requestFullscreen) {
      setFullscreenErrorNotice(
        'Browser atau lingkungan pratinjau ini membatasi mode layar penuh otomatis.',
      )
      setCanBypassFallback(true)
      return
    }

    try {
      await rootElement.requestFullscreen({ navigationUI: 'hide' })
      setIsFullscreenActive(true)
    } catch {
      try {
        await rootElement.requestFullscreen()
        setIsFullscreenActive(true)
      } catch {
        setFullscreenErrorNotice(
          'Permintaan layar penuh ditolak browser. Izinkan fullscreen atau tekan F11 pada keyboard.',
        )
        setCanBypassFallback(true)
      }
    }
  }, [])

  const unlockFallbackView = useCallback(() => {
    setHasBypassedUnsupported(true)
  }, [])

  const isNavigationLocked =
    !isMobileViewport && !isFullscreenActive && !hasBypassedUnsupported

  return {
    isFullscreenActive,
    isNavigationLocked,
    fullscreenErrorNotice,
    canBypassFallback,
    requestBrowserFullscreen,
    unlockFallbackView,
  }
}
