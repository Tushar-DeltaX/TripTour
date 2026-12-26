import { AnimatePresence, motion } from 'framer-motion'
import Signature from '@originkit/ui/signature'

export type TransitionPhase = 'idle' | 'fade-in' | 'signing' | 'fade-out'

interface PageTransitionProps {
  phase: TransitionPhase
  transitionKey: number
  destinationLabel: string
  /** When true, mounts immediately at full black opacity (used for initial load / reload). */
  startOpaque?: boolean
}

export function PageTransition({
  phase,
  transitionKey,
  destinationLabel,
  startOpaque = false,
}: PageTransitionProps) {
  const isVisible = phase !== 'idle'
  const isSigning = phase === 'signing' || phase === 'fade-out'

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={`curtain-${transitionKey}`}
          initial={{ opacity: startOpaque ? 1 : 0 }}
          animate={{ opacity: phase === 'fade-out' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: phase === 'fade-out' ? 0.62 : 0.42,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#090908] text-[#f7f4ee]"
          role="status"
          aria-live="polite"
          aria-label={
            startOpaque ? 'Loading TripTour' : `Navigating to ${destinationLabel}`
          }
        >
          {/* Ambient radial softness so the black canvas feels like cinema velvet */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 45% at 50% 50%, rgba(244, 184, 164, 0.06) 0%, rgba(9, 9, 8, 0) 75%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex w-full flex-col items-center justify-center px-6">
            {/* Fixed-proportion frame so Signature always scales crisply on mobile & desktop */}
            <div className="relative h-[200px] w-full max-w-[580px] sm:h-[250px] md:h-[280px]">
              {isSigning && (
                <Signature
                  key={`sig-${transitionKey}`}
                  text="TripTour"
                  ink="#f7f4ee"
                  size={168}
                  duration={1.35}
                  stagger={0}
                  delay={0.04}
                  outline={true}
                  inset={28}
                  background="transparent"
                />
              )}
            </div>

            {/* Quiet destination eyebrow below the signature */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: phase === 'signing' ? 0.65 : 0,
                y: phase === 'signing' ? 0 : 6,
              }}
              transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#cfc9be]"
            >
              {destinationLabel}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
