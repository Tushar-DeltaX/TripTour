import { ArrowRight } from 'lucide-react'
import StillSunsetMeadow from '@originkit/ui/still-sunset-meadow'

interface HeroSectionProps {
  onExplore: () => void
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] overflow-hidden bg-white"
      aria-label="TripTour Hero"
    >
      {/* Full-bleed Originkit Still Sunset Meadow 3D scene */}
      <div className="absolute inset-0 z-0">
        <StillSunsetMeadow
          horizon={68}
          flowers={4.4}
          grass={5.2}
          voxelSize={10}
          depthBlur={4.4}
          haze={4.8}
          hover={10}
          wind={8.5}
          speed={8.5}
          cloudSpeed={2.8}
          cloudDirection="right"
          seed={7}
          sky={{
            top: '#EAB8BE',
            horizon: '#F9B29B',
            glow: '#FFD296',
          }}
        />
      </div>

      {/* Pure-white editorial sky mist fade matching the serene airy upper canvas.
          pointer-events-none keeps the voxel grass 100% interactive underneath. */}
      <div
        className="hero-sky-fade pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      />

      {/* Centered Editorial Headline Block */}
      <div className="pointer-events-none relative z-20 mx-auto flex min-h-[100svh] max-w-[1120px] flex-col items-center px-6 pt-[13.5vh] sm:pt-[15vh] md:pt-[16vh] text-center">
        <h1 className="animate-fade-up font-serif text-[clamp(3.2rem,8.4vw,6.8rem)] leading-[0.98] tracking-[-0.028em] text-[#141413]">
          A world{' '}
          <span className="text-[#7c7974]">shaped by</span>{' '}
          wonder.
        </h1>

        <p className="animate-fade-up-delay-1 mt-6 max-w-[460px] font-sans text-[15px] sm:text-[16px] font-normal leading-[1.6] tracking-[-0.005em] text-[#6d6a65]">
          An independent travel atelier crafting slow, intentional journeys
          through quiet meadows, sunlit valleys, and timeless landscapes.
        </p>

        <div className="animate-fade-up-delay-2 pointer-events-auto mt-8">
          <button
            type="button"
            onClick={onExplore}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#141413] px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.14em] text-white shadow-[0_10px_28px_rgba(20,20,19,0.14)] transition-all duration-300 hover:bg-[#2a2927] hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Explore Journeys</span>
            <ArrowRight
              size={14}
              strokeWidth={1.75}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>

      {/* Subtle interactive meadow hint tucked gently at bottom-right */}
      <div className="pointer-events-none absolute bottom-5 right-6 z-20 hidden sm:flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#3a3833] backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#8aa228]" />
        Move cursor across the meadow
      </div>
    </section>
  )
}
