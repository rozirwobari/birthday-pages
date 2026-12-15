import {
  Award,
  BriefcaseBusiness,
  Cake,
  Compass,
  Handshake,
  HeartHandshake,
  Sparkles,
  Sun,
} from 'lucide-react'
import type { MilestoneIconKey } from '../data/birthdayContent'

export type GlyphToneVariant = 'amber' | 'obsidian'

export interface MilestoneGlyphProps {
  readonly iconKey: MilestoneIconKey
  readonly boxSizeClassName?: string
  readonly toneVariant?: GlyphToneVariant
}

export function MilestoneGlyph({
  iconKey,
  boxSizeClassName = 'h-12 w-12 sm:h-14 sm:w-14',
  toneVariant = 'amber',
}: MilestoneGlyphProps) {
  const renderIconNode = () => {
    switch (iconKey) {
      case 'cake':
        return <Cake className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      case 'handshake':
        return <Handshake className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      case 'briefcase':
        return (
          <BriefcaseBusiness
            className="h-6 w-6 sm:h-7 sm:w-7"
            aria-hidden="true"
          />
        )
      case 'heartHandshake':
        return (
          <HeartHandshake
            className="h-6 w-6 sm:h-7 sm:w-7"
            aria-hidden="true"
          />
        )
      case 'sparkles':
        return <Sparkles className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      case 'compass':
        return <Compass className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      case 'sun':
        return <Sun className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      case 'award':
        return <Award className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
    }
  }

  if (toneVariant === 'obsidian') {
    return (
      <div
        className={`flex shrink-0 items-center justify-center rounded-2xl ${boxSizeClassName}`}
        style={{
          backgroundColor: '#16161a',
          color: '#fbc40f',
        }}
      >
        {renderIconNode()}
      </div>
    )
  }

  return (
    <div
      className={`clay-amber-pill flex shrink-0 items-center justify-center rounded-2xl ${boxSizeClassName}`}
    >
      {renderIconNode()}
    </div>
  )
}
