import type { SocialPlatformKey } from '../data/birthdayContent'

export interface SocialPlatformGlyphProps {
  readonly platformKey: SocialPlatformKey
  readonly iconClassName?: string
}

export function SocialPlatformGlyph({
  platformKey,
  iconClassName = 'h-5 w-5 sm:h-6 sm:w-6',
}: SocialPlatformGlyphProps) {
  switch (platformKey) {
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          className={iconClassName}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg
          viewBox="0 0 24 24"
          className={iconClassName}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.5 3h-2.9v11.3a2.6 2.6 0 1 1-1.9-2.5V8.9a5.5 5.5 0 1 0 4.8 5.4V8.5a7.2 7.2 0 0 0 4.2 1.3V6.9a4.3 4.3 0 0 1-4.2-3.9Z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg
          viewBox="0 0 24 24"
          className={iconClassName}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.8a2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2c.4-1.8.4-4.8.4-4.8s0-3-.4-4.8ZM10 15.2V8.8L15.6 12 10 15.2Z" />
        </svg>
      )
  }
}
