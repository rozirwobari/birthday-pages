import { useRef } from 'react'
import { MotionConfig } from 'motion/react'
import { BIRTHDAY_JOURNEY_CONFIG } from '../data/birthdayContent'
import { useFullscreenGate } from '../hooks/useFullscreenGate'
import { useHorizontalJourney } from '../hooks/useHorizontalJourney'
import { useThemePreference } from '../hooks/useThemePreference'
import { useViewportDevice } from '../hooks/useViewportDevice'
import { AmbientJourneyShapes } from './AmbientJourneyShapes'
import { CreditsClosingSection } from './CreditsClosingSection'
import { FullscreenPromptModal } from './FullscreenPromptModal'
import { InfluencerShowcaseSection } from './InfluencerShowcaseSection'
import { MilestoneSectionCard } from './MilestoneSectionCard'
import { ThemeToggleButton } from './ThemeToggleButton'

export function BirthdayJourneyApp() {
  const scrollDriverRef = useRef<HTMLDivElement | null>(null)
  const viewportStageRef = useRef<HTMLElement | null>(null)
  const stagePivotRef = useRef<HTMLDivElement | null>(null)
  const trackContainerRef = useRef<HTMLDivElement | null>(null)
  const ambientLayerRef = useRef<HTMLDivElement | null>(null)

  const { isMobileViewport, isCompactHeight } = useViewportDevice()
  const { activeThemeMode, toggleThemeMode } = useThemePreference()
  const {
    isNavigationLocked,
    fullscreenErrorNotice,
    canBypassFallback,
    requestBrowserFullscreen,
    unlockFallbackView,
  } = useFullscreenGate(isMobileViewport)

  const allSections = BIRTHDAY_JOURNEY_CONFIG.journeySections
  const horizontalSections = allSections.filter(
    (sectionEntry) => sectionEntry.sectionKind !== 'creditsOutro',
  )
  const totalSectionCount = allSections.length

  useHorizontalJourney({
    horizontalSectionCount: horizontalSections.length,
    totalSectionCount,
    isNavigationLocked,
    scrollDriverRef,
    viewportStageRef,
    stagePivotRef,
    trackContainerRef,
    ambientLayerRef,
  })

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative w-full select-none"
        style={{
          backgroundColor: 'var(--stage-backdrop)',
          color: 'var(--ink-primary)',
        }}
      >
        <div ref={scrollDriverRef} aria-hidden="true" className="w-full" />

        <ThemeToggleButton
          activeThemeMode={activeThemeMode}
          onToggleTheme={toggleThemeMode}
        />

        <FullscreenPromptModal
          isModalVisible={isNavigationLocked}
          recipientName={BIRTHDAY_JOURNEY_CONFIG.recipientDisplayName}
          fullscreenErrorNotice={fullscreenErrorNotice}
          canBypassFallback={canBypassFallback}
          onRequestFullscreen={requestBrowserFullscreen}
          onUnlockFallback={unlockFallbackView}
        />

        <main
          ref={viewportStageRef}
          className="fixed inset-0 z-10 h-dvh w-screen overflow-hidden"
        >
          <AmbientJourneyShapes ambientLayerRef={ambientLayerRef} />

          <div
            ref={stagePivotRef}
            className="relative z-10 w-screen will-change-transform"
          >
            <div className="h-dvh w-screen overflow-hidden">
              <div
                ref={trackContainerRef}
                className="flex h-full w-max flex-nowrap will-change-transform"
              >
                {horizontalSections.map((sectionItem, sectionIndex) => {
                  if (sectionItem.sectionKind === 'influencerShowcase') {
                    return (
                      <InfluencerShowcaseSection
                        key={sectionItem.sectionSlug}
                        sectionItem={sectionItem}
                        totalSectionCount={totalSectionCount}
                        socialProfiles={BIRTHDAY_JOURNEY_CONFIG.socialProfiles}
                        isMobileViewport={isMobileViewport}
                        isCompactHeight={isCompactHeight}
                      />
                    )
                  }

                  return (
                    <MilestoneSectionCard
                      key={sectionItem.sectionSlug}
                      sectionItem={sectionItem}
                      sectionIndex={sectionIndex}
                      totalSectionCount={totalSectionCount}
                      isMobileViewport={isMobileViewport}
                      isCompactHeight={isCompactHeight}
                    />
                  )
                })}
              </div>
            </div>

            <CreditsClosingSection
              creditsSectionData={BIRTHDAY_JOURNEY_CONFIG.creditsSectionData}
              isMobileViewport={isMobileViewport}
              isCompactHeight={isCompactHeight}
            />
          </div>
        </main>
      </div>
    </MotionConfig>
  )
}
