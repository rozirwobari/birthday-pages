import { ExternalLink } from 'lucide-react'
import { motion as motionElement } from 'motion/react'
import { createScrollRevealVariants } from '../constants/motionPresets'
import type {
  JourneySectionItem,
  SocialPlatformKey,
  SocialProfileEntry,
} from '../data/birthdayContent'

export interface InfluencerShowcaseSectionProps {
  readonly sectionItem: JourneySectionItem
  readonly totalSectionCount: number
  readonly socialProfiles: readonly SocialProfileEntry[]
  readonly isMobileViewport: boolean
  readonly isCompactHeight: boolean
}

function renderSocialPlatformIcon(platformKey: SocialPlatformKey) {
  switch (platformKey) {
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 sm:h-5 sm:w-5"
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
          className="h-4 w-4 sm:h-5 sm:w-5"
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
          className="h-4 w-4 sm:h-5 sm:w-5"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.8a2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2c.4-1.8.4-4.8.4-4.8s0-3-.4-4.8ZM10 15.2V8.8L15.6 12 10 15.2Z" />
        </svg>
      )
  }
}

export function InfluencerShowcaseSection({
  sectionItem,
  socialProfiles,
  isMobileViewport,
  isCompactHeight,
}: InfluencerShowcaseSectionProps) {
  const headerRevealVariants = createScrollRevealVariants(0, isMobileViewport)
  const viewportConfig = {
    once: true,
    amount: isCompactHeight ? ('some' as const) : 0.15,
  }

  return (
    <section
      aria-label={sectionItem.headlineText}
      data-journey-panel={sectionItem.sectionSlug}
      className="relative flex h-dvh w-screen shrink-0 items-stretch p-2 sm:p-3.5 lg:p-5"
    >
      <div
        data-surface-card
        className="clay-stage-sheet relative flex h-full w-full flex-col justify-between gap-4 overflow-hidden rounded-[24px] px-5 py-5 sm:gap-6 sm:rounded-[34px] sm:px-11 sm:py-8 lg:px-16 lg:py-11"
      >
        <div
          aria-hidden="true"
          data-parallax-accent
          className="pointer-events-none absolute -top-16 -right-12 z-0 h-52 w-52 rounded-full opacity-25 sm:h-72 sm:w-72"
          style={{ backgroundColor: 'var(--brand-amber)' }}
        />

        <motionElement.div
          variants={headerRevealVariants}
          initial="hiddenState"
          whileInView="visibleState"
          viewport={viewportConfig}
          className="relative z-10"
        >
          <h2
            className="mt-3 max-w-5xl text-xl leading-tight font-extrabold tracking-tight sm:text-3xl lg:text-4xl xl:text-[2.75rem]"
            style={{ color: 'var(--ink-primary)' }}
          >
            {sectionItem.headlineText}
          </h2>

          <p
            className="mt-1.5 max-w-4xl text-xs leading-relaxed font-medium sm:mt-2 sm:text-base lg:text-lg"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {sectionItem.leadMessage}
          </p>
        </motionElement.div>

        <div className="relative z-10 my-auto grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-6">
          {socialProfiles.map((profileItem, profileIndex) => {
            const galleryCardVariants = createScrollRevealVariants(
              profileIndex,
              isMobileViewport,
            )

            return (
              <motionElement.article
                key={profileItem.platformKey}
                variants={galleryCardVariants}
                initial="hiddenState"
                whileInView="visibleState"
                viewport={viewportConfig}
                className="clay-photocard-frame grid grid-cols-12 items-center gap-3 rounded-[20px] p-2.5 sm:rounded-[26px] sm:p-3.5 md:flex md:flex-col md:items-stretch md:justify-between md:gap-3.5"
              >
                <div className="col-span-6 aspect-video w-full overflow-hidden rounded-[14px] sm:col-span-5 md:col-span-12 md:rounded-[18px]">
                  <img
                    src={profileItem.galleryImagePath}
                    alt={profileItem.galleryImageAlt}
                    width={1920}
                    height={1080}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="col-span-6 flex items-center justify-between gap-2 px-1 sm:col-span-7 md:col-span-12">
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11"
                      style={{
                        backgroundColor: profileItem.solidAccentHex,
                        color: profileItem.solidBadgeInkHex,
                      }}
                    >
                      {renderSocialPlatformIcon(profileItem.platformKey)}
                    </div>

                    <div className="min-w-0">
                      <p
                        className="truncate text-sm font-extrabold sm:text-base lg:text-lg"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {profileItem.platformLabel}
                      </p>
                      <p
                        className="truncate text-xs font-semibold sm:text-sm"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {profileItem.accountHandle}
                      </p>
                    </div>
                  </div>

                  <a
                    href={profileItem.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka profil ${profileItem.platformLabel}`}
                    className="clay-amber-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10"
                  >
                    <ExternalLink
                      className="h-4 w-4 sm:h-4.5 sm:w-4.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motionElement.article>
            )
          })}
        </div>

        <div className="relative z-10 hidden items-center justify-between sm:flex">
          <p
            className="text-sm font-semibold"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {sectionItem.supportingNote}
          </p>
        </div>
      </div>
    </section>
  )
}
