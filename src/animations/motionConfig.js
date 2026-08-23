/**
 * Centralized Motion & Animation Configuration
 * Custom cubic-bezier easing curves and standardized timing tokens
 */

export const motionConfig = {
  // Durations
  fast: 0.25,
  normal: 0.45,
  slow: 0.8,
  luxury: 1.2,

  // Precision Easing Curves
  ease: {
    // High-fashion studio reveal curve
    editorial: [0.16, 1, 0.3, 1],
    // Smooth deceleration
    smoothOut: [0.22, 1, 0.36, 1],
    // Sharp entry and exit
    circInOut: [0.85, 0, 0.15, 1],
    // Gentle spring
    softSpring: { type: "spring", stiffness: 350, damping: 30 }
  },

  // Reusable Framer Motion Variants
  variants: {
    fadeInUp: {
      hidden: { opacity: 0, y: 30 },
      visible: (custom = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
          delay: custom * 0.1,
          ease: [0.16, 1, 0.3, 1]
        }
      })
    },

    fadeMaskUp: {
      hidden: { y: "110%", opacity: 0 },
      visible: (custom = 0) => ({
        y: "0%",
        opacity: 1,
        transition: {
          duration: 0.85,
          delay: custom * 0.12,
          ease: [0.16, 1, 0.3, 1]
        }
      })
    },

    staggerContainer: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.12,
          delayChildren: 0.1
        }
      }
    },

    dialogueLeft: {
      hidden: { opacity: 0, x: -40, scale: 0.95 },
      visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
      }
    },

    dialogueRight: {
      hidden: { opacity: 0, x: 40, scale: 0.95 },
      visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
      }
    }
  }
};

export default motionConfig;
