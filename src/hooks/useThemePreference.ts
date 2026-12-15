import { useCallback, useEffect, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { flushSync } from 'react-dom'

export type ThemeModeOption = 'light' | 'dark'

export interface ThemePreferenceState {
  readonly activeThemeMode: ThemeModeOption
  readonly toggleThemeMode: (
    clickEvent?: ReactMouseEvent<HTMLButtonElement>,
  ) => void
}

interface ViewTransitionController {
  readonly ready: Promise<void>
}

type DocumentWithTransition = Document & {
  startViewTransition?: (
    updateCallback: () => void,
  ) => ViewTransitionController
}

function applyThemeToDocument(targetThemeMode: ThemeModeOption): void {
  const rootHtmlElement = document.documentElement
  const isDarkActive = targetThemeMode === 'dark'

  rootHtmlElement.classList.toggle('dark', isDarkActive)

  const themeColorMeta = document.querySelector('meta[name="theme-color"]')
  if (themeColorMeta) {
    themeColorMeta.setAttribute(
      'content',
      isDarkActive ? '#121318' : '#f7f4ec',
    )
  }
}

export function useThemePreference(): ThemePreferenceState {
  const [activeThemeMode, setActiveThemeMode] =
    useState<ThemeModeOption>('light')

  useEffect(() => {
    applyThemeToDocument(activeThemeMode)
  }, [activeThemeMode])

  const toggleThemeMode = useCallback(
    (clickEvent?: ReactMouseEvent<HTMLButtonElement>) => {
      const nextThemeMode: ThemeModeOption =
        activeThemeMode === 'light' ? 'dark' : 'light'

      const documentWithTransition = document as DocumentWithTransition
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      if (
        prefersReducedMotion ||
        !documentWithTransition.startViewTransition
      ) {
        setActiveThemeMode(nextThemeMode)
        applyThemeToDocument(nextThemeMode)
        return
      }

      let dropletOriginX = window.innerWidth - 44
      let dropletOriginY = 36

      if (clickEvent) {
        const buttonBounds = clickEvent.currentTarget.getBoundingClientRect()
        if (clickEvent.clientX > 0 || clickEvent.clientY > 0) {
          dropletOriginX = clickEvent.clientX
          dropletOriginY = clickEvent.clientY
        } else {
          dropletOriginX = buttonBounds.left + buttonBounds.width / 2
          dropletOriginY = buttonBounds.top + buttonBounds.height / 2
        }
      }

      const maxDropletRadius = Math.hypot(
        Math.max(dropletOriginX, window.innerWidth - dropletOriginX),
        Math.max(dropletOriginY, window.innerHeight - dropletOriginY),
      )

      const viewTransition = documentWithTransition.startViewTransition(() => {
        flushSync(() => {
          setActiveThemeMode(nextThemeMode)
        })
        applyThemeToDocument(nextThemeMode)
      })

      viewTransition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${dropletOriginX}px ${dropletOriginY}px)`,
                `circle(${maxDropletRadius}px at ${dropletOriginX}px ${dropletOriginY}px)`,
              ],
            },
            {
              duration: 720,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            },
          )
        })
        .catch(() => {
          applyThemeToDocument(nextThemeMode)
        })
    },
    [activeThemeMode],
  )

  return {
    activeThemeMode,
    toggleThemeMode,
  }
}
