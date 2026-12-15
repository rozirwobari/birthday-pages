import type { Variants } from 'motion/react'

export const MOTION_EASE_CURVE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
]

export function createHeroEntranceVariants(isMobileViewport: boolean): Variants {
  const verticalOffset = isMobileViewport ? 8 : 12

  return {
    hiddenState: {
      opacity: 0,
      y: verticalOffset,
    },
    visibleState: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0,
        ease: MOTION_EASE_CURVE,
      },
    },
  }
}

export function createScrollRevealVariants(
  staggerIndex: number,
  isMobileViewport: boolean,
): Variants {
  const verticalOffset = isMobileViewport ? 8 : 12
  const revealDelay = 0.1 + (isMobileViewport ? 0 : staggerIndex * 0.1)

  return {
    hiddenState: {
      opacity: 0,
      y: verticalOffset,
    },
    visibleState: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.0,
        delay: revealDelay,
        ease: MOTION_EASE_CURVE,
      },
    },
  }
}

export const MEDIA_SCALE_REVEAL_VARIANTS: Variants = {
  hiddenState: {
    opacity: 0,
    scale: 0.98,
  },
  visibleState: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.0,
      delay: 0.1,
      ease: MOTION_EASE_CURVE,
    },
  },
}
