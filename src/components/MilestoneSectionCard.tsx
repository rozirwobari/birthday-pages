import { motion as motionElement } from 'motion/react'
import {
  createHeroEntranceVariants,
  createScrollRevealVariants,
} from '../constants/motionPresets'
import type { JourneySectionItem } from '../data/birthdayContent'

export interface MilestoneSectionCardProps {
  readonly sectionItem: JourneySectionItem
  readonly sectionIndex: number
  readonly totalSectionCount: number
  readonly isMobileViewport: boolean
  readonly isCompactHeight: boolean
}

export function MilestoneSectionCard({
  sectionItem,
  sectionIndex,
  isMobileViewport,
  isCompactHeight,
}: MilestoneSectionCardProps) {
  const isHeroSection = sectionIndex === 0
  const sectionRevealVariants = isHeroSection
    ? createHeroEntranceVariants(isMobileViewport)
    : createScrollRevealVariants(0, isMobileViewport)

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
        className="clay-stage-sheet relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[24px] px-5 py-5 sm:rounded-[34px] sm:px-11 sm:py-9 lg:px-20 lg:py-12"
      >
        <div
          aria-hidden="true"
          data-parallax-accent
          className="pointer-events-none absolute -right-12 -bottom-16 z-0 h-56 w-56 rounded-full opacity-35 sm:-right-10 sm:-bottom-14 sm:h-80 sm:w-80 lg:h-96 lg:w-96"
          style={{ backgroundColor: 'var(--brand-amber)' }}
        />

        <span
          aria-hidden="true"
          data-parallax-accent
          className="pointer-events-none absolute right-6 bottom-6 z-0 text-[6.5rem] leading-none font-black tracking-tighter opacity-[0.07] select-none sm:right-12 sm:bottom-10 sm:text-[11rem] lg:right-16 lg:text-[15rem]"
          style={{ color: 'var(--ink-primary)' }}
        >
          {sectionItem.chapterOrder}
        </span>

        <motionElement.div
          variants={sectionRevealVariants}
          initial="hiddenState"
          animate={isHeroSection ? 'visibleState' : undefined}
          whileInView={isHeroSection ? undefined : 'visibleState'}
          viewport={isHeroSection ? undefined : viewportConfig}
          className="relative z-10 flex h-full w-full flex-col justify-between"
        >
          <div className="my-auto py-4 sm:py-6">
            {isHeroSection ? (
              <h1
                className="max-w-5xl text-3xl leading-[1.06] font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-[4.1rem]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {sectionItem.headlineText}
              </h1>
            ) : (
              <h2
                className="max-w-5xl text-2xl leading-[1.08] font-extrabold tracking-tight sm:text-4xl lg:text-5xl xl:text-[3.5rem]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {sectionItem.headlineText}
              </h2>
            )}

            <div className="mt-5 grid grid-cols-1 items-start gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-12 lg:gap-12">
              <p
                className="text-sm leading-relaxed font-semibold sm:text-xl lg:col-span-7 lg:text-[1.4rem]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {sectionItem.leadMessage}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {sectionItem.highlightChips.map((chipLabel) => (
                <span
                  key={chipLabel}
                  className="clay-glass-pill rounded-full px-3.5 py-1.5 text-xs font-semibold sm:px-4 sm:py-2 sm:text-sm"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {chipLabel}
                </span>
              ))}
            </div>
          </div>
        </motionElement.div>
      </div>
    </section>
  )
}
