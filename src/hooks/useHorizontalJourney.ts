import { useCallback, useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import gsapCore from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LenisScroller from 'lenis'

gsapCore.registerPlugin(ScrollTrigger)

const HORIZONTAL_TRIGGER_ID = 'birthday-horizontal-journey'
const VERTICAL_CREDITS_TRIGGER_ID = 'birthday-vertical-credits'

export interface HorizontalJourneyParams {
  readonly horizontalSectionCount: number
  readonly totalSectionCount: number
  readonly isNavigationLocked: boolean
  readonly scrollDriverRef: RefObject<HTMLDivElement | null>
  readonly viewportStageRef: RefObject<HTMLElement | null>
  readonly stagePivotRef: RefObject<HTMLDivElement | null>
  readonly trackContainerRef: RefObject<HTMLDivElement | null>
  readonly ambientLayerRef: RefObject<HTMLDivElement | null>
}

export interface HorizontalJourneyState {
  readonly navigateToSection: (targetIndex: number) => void
}

export function useHorizontalJourney({
  horizontalSectionCount,
  totalSectionCount,
  isNavigationLocked,
  scrollDriverRef,
  viewportStageRef,
  stagePivotRef,
  trackContainerRef,
  ambientLayerRef,
}: HorizontalJourneyParams): HorizontalJourneyState {
  const lenisInstanceRef = useRef<LenisScroller | null>(null)
  const targetSectionRef = useRef<number>(0)
  const isKeyboardAnimatingRef = useRef<boolean>(false)
  const isNavigationLockedRef = useRef<boolean>(isNavigationLocked)

  useEffect(() => {
    isNavigationLockedRef.current = isNavigationLocked
  }, [isNavigationLocked])

  const navigateToSection = useCallback(
    (requestedIndex: number) => {
      if (isNavigationLockedRef.current) {
        return
      }

      const clampedIndex = Math.max(
        0,
        Math.min(totalSectionCount - 1, requestedIndex),
      )
      const horizontalTrigger = ScrollTrigger.getById(HORIZONTAL_TRIGGER_ID)
      const verticalTrigger = ScrollTrigger.getById(VERTICAL_CREDITS_TRIGGER_ID)
      const lenisInstance = lenisInstanceRef.current

      if (!horizontalTrigger || !lenisInstance) {
        return
      }

      let targetScrollY = horizontalTrigger.start

      if (clampedIndex < horizontalSectionCount) {
        const horizontalDenominator = Math.max(1, horizontalSectionCount - 1)
        const progressRatio = clampedIndex / horizontalDenominator
        const horizontalSpan = horizontalTrigger.end - horizontalTrigger.start
        targetScrollY = horizontalTrigger.start + horizontalSpan * progressRatio
      } else if (verticalTrigger) {
        targetScrollY = verticalTrigger.end
      } else {
        targetScrollY = horizontalTrigger.end + window.innerHeight
      }

      targetSectionRef.current = clampedIndex
      isKeyboardAnimatingRef.current = true

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      lenisInstance.scrollTo(targetScrollY, {
        duration: prefersReducedMotion ? 0.01 : 1.0,
        immediate: prefersReducedMotion,
        onComplete: () => {
          isKeyboardAnimatingRef.current = false
        },
      })
    },
    [horizontalSectionCount, totalSectionCount],
  )

  useEffect(() => {
    const scrollDriverElement = scrollDriverRef.current
    const viewportStageElement = viewportStageRef.current
    const stagePivotElement = stagePivotRef.current
    const trackContainerElement = trackContainerRef.current

    if (
      !scrollDriverElement ||
      !viewportStageElement ||
      !stagePivotElement ||
      !trackContainerElement
    ) {
      return
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const computeHorizontalDistance = () =>
      Math.max(0, trackContainerElement.scrollWidth - window.innerWidth)

    const computeVerticalCreditsDistance = () => window.innerHeight

    const syncDriverHeight = () => {
      const horizontalDistance = computeHorizontalDistance()
      const verticalCreditsDistance = computeVerticalCreditsDistance()
      scrollDriverElement.style.height = `${
        window.innerHeight + horizontalDistance + verticalCreditsDistance
      }px`
    }

    syncDriverHeight()

    const lenisInstance = new LenisScroller({
      duration: prefersReducedMotion ? 0.01 : 1.15,
      easing: (scrollProgress: number) =>
        Math.min(1, 1.001 - Math.pow(2, -10 * scrollProgress)),
      orientation: 'vertical',
      gestureOrientation: 'both',
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 1,
      touchMultiplier: 1.35,
      autoRaf: false,
    })

    lenisInstanceRef.current = lenisInstance

    if (isNavigationLockedRef.current) {
      lenisInstance.stop()
    }

    const handleLenisScroll = () => {
      ScrollTrigger.update()
    }

    lenisInstance.on('scroll', handleLenisScroll)

    const handleTickerFrame = (elapsedSeconds: number) => {
      lenisInstance.raf(elapsedSeconds * 1000)
    }

    gsapCore.ticker.add(handleTickerFrame)
    gsapCore.ticker.lagSmoothing(0)

    const cancelKeyboardLockFlag = () => {
      isKeyboardAnimatingRef.current = false
    }

    window.addEventListener('wheel', cancelKeyboardLockFlag, { passive: true })
    window.addEventListener('touchstart', cancelKeyboardLockFlag, {
      passive: true,
    })

    const gsapContext = gsapCore.context(() => {
      const horizontalTween = gsapCore.to(trackContainerElement, {
        x: () => -computeHorizontalDistance(),
        ease: 'none',
        scrollTrigger: {
          id: HORIZONTAL_TRIGGER_ID,
          trigger: scrollDriverElement,
          start: 'top top',
          end: () => `+=${Math.max(1, computeHorizontalDistance())}`,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (triggerInstance: ScrollTrigger) => {
            if (isKeyboardAnimatingRef.current) {
              return
            }

            const horizontalEnd = computeHorizontalDistance()
            if (window.scrollY <= horizontalEnd + 2) {
              const clampedProgress = Math.min(
                1,
                Math.max(0, triggerInstance.progress),
              )
              const computedIndex = Math.min(
                horizontalSectionCount - 1,
                Math.max(
                  0,
                  Math.round(clampedProgress * (horizontalSectionCount - 1)),
                ),
              )
              targetSectionRef.current = computedIndex
            }
          },
        },
      })

      gsapCore.to(stagePivotElement, {
        y: () => -computeVerticalCreditsDistance(),
        ease: 'none',
        scrollTrigger: {
          id: VERTICAL_CREDITS_TRIGGER_ID,
          trigger: scrollDriverElement,
          start: () => `top+=${computeHorizontalDistance()} top`,
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (triggerInstance: ScrollTrigger) => {
            if (isKeyboardAnimatingRef.current) {
              return
            }

            const horizontalEnd = computeHorizontalDistance()
            if (window.scrollY > horizontalEnd + 2) {
              targetSectionRef.current =
                triggerInstance.progress >= 0.45
                  ? totalSectionCount - 1
                  : horizontalSectionCount - 1
            }
          },
        },
      })

      const ambientLayerElement = ambientLayerRef.current
      if (ambientLayerElement && !prefersReducedMotion) {
        gsapCore.to(ambientLayerElement, {
          xPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: scrollDriverElement,
            start: 'top top',
            end: () => `+=${Math.max(1, computeHorizontalDistance())}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
      }

      if (!prefersReducedMotion) {
        const sectionPanels = gsapCore.utils.toArray<HTMLElement>(
          '[data-journey-panel]',
          trackContainerElement,
        )

        sectionPanels.forEach(
          (sectionElement: HTMLElement, sectionIndex: number) => {
            const surfaceCardElement =
              sectionElement.querySelector<HTMLElement>('[data-surface-card]')

            if (!surfaceCardElement) {
              return
            }

            if (sectionIndex === 0) {
              gsapCore.fromTo(
                surfaceCardElement,
                { scale: 1, y: 0, opacity: 1 },
                {
                  scale: 0.94,
                  y: 24,
                  opacity: 0.5,
                  ease: 'none',
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: sectionElement,
                    containerAnimation: horizontalTween,
                    start: 'left left',
                    end: 'right left',
                    scrub: true,
                  },
                },
              )
              return
            }

            if (sectionIndex === sectionPanels.length - 1) {
              gsapCore.fromTo(
                surfaceCardElement,
                { scale: 0.9, y: 42, opacity: 0.35 },
                {
                  scale: 1,
                  y: 0,
                  opacity: 1,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: sectionElement,
                    containerAnimation: horizontalTween,
                    start: 'left right',
                    end: 'left left',
                    scrub: true,
                  },
                },
              )
              return
            }

            const surfaceTimeline = gsapCore.timeline({
              scrollTrigger: {
                trigger: sectionElement,
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            })

            surfaceTimeline
              .fromTo(
                surfaceCardElement,
                { scale: 0.9, y: 42, opacity: 0.35 },
                {
                  scale: 1,
                  y: 0,
                  opacity: 1,
                  duration: 0.5,
                  ease: 'power2.out',
                },
              )
              .to(surfaceCardElement, {
                scale: 0.94,
                y: 24,
                opacity: 0.5,
                duration: 0.5,
                ease: 'power1.in',
              })
          },
        )

        const creditsSurfaceElement =
          stagePivotElement.querySelector<HTMLElement>('[data-credits-surface]')

        if (creditsSurfaceElement) {
          gsapCore.fromTo(
            creditsSurfaceElement,
            { scale: 0.9, y: 42, opacity: 0.35 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: scrollDriverElement,
                start: () => `top+=${computeHorizontalDistance()} top`,
                end: 'bottom bottom',
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          )
        }

        const parallaxAccentNodes = gsapCore.utils.toArray<HTMLElement>(
          '[data-parallax-accent]',
          trackContainerElement,
        )

        parallaxAccentNodes.forEach((accentElement: HTMLElement) => {
          gsapCore.fromTo(
            accentElement,
            { y: 18 },
            {
              y: -18,
              ease: 'none',
              scrollTrigger: {
                trigger: accentElement,
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          )
        })
      }
    }, viewportStageElement)

    let refreshAnimationId = 0
    const scheduleScrollRefresh = () => {
      if (refreshAnimationId) {
        window.cancelAnimationFrame(refreshAnimationId)
      }
      refreshAnimationId = window.requestAnimationFrame(() => {
        syncDriverHeight()
        ScrollTrigger.refresh()
      })
    }

    const handleFullscreenReposition = () => {
      scheduleScrollRefresh()
      window.setTimeout(scheduleScrollRefresh, 120)
    }

    const resizeObserver = new ResizeObserver(scheduleScrollRefresh)
    resizeObserver.observe(viewportStageElement)
    resizeObserver.observe(trackContainerElement)

    document.addEventListener('fullscreenchange', handleFullscreenReposition)
    window.addEventListener('resize', scheduleScrollRefresh, { passive: true })
    window.addEventListener('load', scheduleScrollRefresh)
    document.fonts?.ready.then(scheduleScrollRefresh)
    scheduleScrollRefresh()

    return () => {
      if (refreshAnimationId) {
        window.cancelAnimationFrame(refreshAnimationId)
      }
      resizeObserver.disconnect()
      document.removeEventListener(
        'fullscreenchange',
        handleFullscreenReposition,
      )
      window.removeEventListener('resize', scheduleScrollRefresh)
      window.removeEventListener('load', scheduleScrollRefresh)
      window.removeEventListener('wheel', cancelKeyboardLockFlag)
      window.removeEventListener('touchstart', cancelKeyboardLockFlag)
      gsapContext.revert()
      lenisInstance.off('scroll', handleLenisScroll)
      gsapCore.ticker.remove(handleTickerFrame)
      lenisInstance.destroy()
      lenisInstanceRef.current = null
    }
  }, [
    horizontalSectionCount,
    totalSectionCount,
    scrollDriverRef,
    viewportStageRef,
    stagePivotRef,
    trackContainerRef,
    ambientLayerRef,
  ])

  useEffect(() => {
    const lenisInstance = lenisInstanceRef.current
    if (!lenisInstance) {
      return
    }

    if (isNavigationLocked) {
      lenisInstance.stop()

      const preventLockedWheel = (wheelEvent: WheelEvent) => {
        wheelEvent.preventDefault()
      }

      const preventLockedTouch = (touchEvent: TouchEvent) => {
        touchEvent.preventDefault()
      }

      window.addEventListener('wheel', preventLockedWheel, { passive: false })
      window.addEventListener('touchmove', preventLockedTouch, {
        passive: false,
      })

      return () => {
        window.removeEventListener('wheel', preventLockedWheel)
        window.removeEventListener('touchmove', preventLockedTouch)
      }
    }

    lenisInstance.start()
    const frameId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => window.cancelAnimationFrame(frameId)
  }, [isNavigationLocked])

  useEffect(() => {
    const handleKeyboardArrow = (keyboardEvent: KeyboardEvent) => {
      if (
        keyboardEvent.altKey ||
        keyboardEvent.ctrlKey ||
        keyboardEvent.metaKey
      ) {
        return
      }

      const activeTarget = keyboardEvent.target as HTMLElement | null
      const tagNameUpper = activeTarget?.tagName
      if (
        tagNameUpper === 'INPUT' ||
        tagNameUpper === 'TEXTAREA' ||
        activeTarget?.isContentEditable
      ) {
        return
      }

      const arrowKey = keyboardEvent.key
      const isLeftSlideKey = arrowKey === 'ArrowUp' || arrowKey === 'ArrowLeft'
      const isRightSlideKey =
        arrowKey === 'ArrowDown' || arrowKey === 'ArrowRight'
      const isScrollBypassKey =
        arrowKey === ' ' ||
        arrowKey === 'PageUp' ||
        arrowKey === 'PageDown' ||
        arrowKey === 'Home' ||
        arrowKey === 'End'

      if (isNavigationLockedRef.current) {
        if (isLeftSlideKey || isRightSlideKey || isScrollBypassKey) {
          keyboardEvent.preventDefault()
        }
        return
      }

      if (!isLeftSlideKey && !isRightSlideKey) {
        return
      }

      keyboardEvent.preventDefault()

      if (isLeftSlideKey) {
        navigateToSection(targetSectionRef.current - 1)
      } else {
        navigateToSection(targetSectionRef.current + 1)
      }
    }

    window.addEventListener('keydown', handleKeyboardArrow)

    return () => {
      window.removeEventListener('keydown', handleKeyboardArrow)
    }
  }, [navigateToSection])

  return {
    navigateToSection,
  }
}
