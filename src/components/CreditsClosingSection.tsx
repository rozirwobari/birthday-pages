import { motion as motionElement } from 'motion/react'
import { createScrollRevealVariants } from '../constants/motionPresets'
import type { CreditsSectionData } from '../data/birthdayContent'
import { SocialPlatformGlyph } from './SocialPlatformGlyph'

export interface CreditsClosingSectionProps {
  readonly creditsSectionData: CreditsSectionData
  readonly isMobileViewport: boolean
  readonly isCompactHeight: boolean
}

export function CreditsClosingSection({
  creditsSectionData,
  isMobileViewport,
  isCompactHeight,
}: CreditsClosingSectionProps) {
  const creditsRevealVariants = createScrollRevealVariants(0, isMobileViewport)
  const viewportConfig = {
    once: true,
    amount: isCompactHeight ? ('some' as const) : 0.15,
  }

  return (
    <section
      aria-label="Credits"
      data-credits-section
      className="relative flex h-dvh w-screen shrink-0 items-stretch p-2 sm:p-3.5 lg:p-5"
    >
      <div
        data-credits-surface
        className="clay-stage-sheet relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[24px] px-6 py-8 text-center sm:rounded-[34px] sm:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 z-0 h-56 w-56 rounded-full opacity-25 sm:h-80 sm:w-80"
          style={{ backgroundColor: 'var(--brand-amber)' }}
        />

        <motionElement.div
          variants={creditsRevealVariants}
          initial="hiddenState"
          whileInView="visibleState"
          viewport={viewportConfig}
          className="relative z-10 flex flex-col items-center"
        >
          <div className="clay-amber-pill rounded-full p-2 sm:p-2.5">
            <div className="h-32 w-32 overflow-hidden rounded-full sm:h-44 sm:w-44 lg:h-48 lg:w-48">
              <img
                src={creditsSectionData.profilePhotoPath}
                alt={creditsSectionData.profilePhotoAlt}
                width={1080}
                height={1080}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <p
            className="mt-6 text-xs font-semibold sm:mt-8 sm:text-sm"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {creditsSectionData.creatorCreditLabel}
          </p>

          <h2
            className="mt-1.5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            {creditsSectionData.creatorCreditName}
          </h2>

          <span className="clay-glass-pill mt-4 inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold sm:mt-5 sm:text-sm">
            {creditsSectionData.websiteCreatedDate}
          </span>

          <div
            className="mt-5 flex items-center justify-center gap-3.5 sm:mt-6 sm:gap-4"
            aria-label={`Media sosial ${creditsSectionData.creatorCreditName}`}
          >
            {creditsSectionData.creatorSocialLinks.map((socialLinkItem) => (
              <a
                key={socialLinkItem.platformKey}
                href={socialLinkItem.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${socialLinkItem.platformLabel} ${creditsSectionData.creatorCreditName}`}
                className="flex h-11 w-11 items-center justify-center rounded-2xl border sm:h-12 sm:w-12"
                style={{
                  backgroundColor: socialLinkItem.solidAccentHex,
                  color: socialLinkItem.solidBadgeInkHex,
                  borderColor: 'var(--glass-border)',
                  boxShadow: 'var(--clay-pill-shadow)',
                }}
              >
                <SocialPlatformGlyph platformKey={socialLinkItem.platformKey} />
              </a>
            ))}
          </div>
        </motionElement.div>
      </div>
    </section>
  )
}
