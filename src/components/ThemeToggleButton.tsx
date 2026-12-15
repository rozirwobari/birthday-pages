import type { MouseEvent as ReactMouseEvent } from 'react'
import { MoonStar, SunMedium } from 'lucide-react'
import type { ThemeModeOption } from '../hooks/useThemePreference'

export interface ThemeToggleButtonProps {
  readonly activeThemeMode: ThemeModeOption
  readonly onToggleTheme: (
    clickEvent: ReactMouseEvent<HTMLButtonElement>,
  ) => void
}

export function ThemeToggleButton({
  activeThemeMode,
  onToggleTheme,
}: ThemeToggleButtonProps) {
  const isDarkSelected = activeThemeMode === 'dark'

  return (
    <button
      type="button"
      onClick={(clickEvent) => onToggleTheme(clickEvent)}
      aria-pressed={isDarkSelected}
      aria-label={
        isDarkSelected ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
      }
      className="clay-glass-modal fixed top-5 right-5 z-50 flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide sm:top-7 sm:right-7 sm:px-4 sm:py-2.5 sm:text-sm"
      style={{ color: 'var(--ink-primary)' }}
    >
      <span className="clay-amber-pill flex h-6 w-6 items-center justify-center rounded-full sm:h-7 sm:w-7">
        {isDarkSelected ? (
          <SunMedium className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        ) : (
          <MoonStar className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        )}
      </span>
      <span>{isDarkSelected ? 'Light' : 'Dark'}</span>
    </button>
  )
}
