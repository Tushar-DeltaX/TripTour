declare module '@originkit/ui/still-sunset-meadow' {
  import type { ComponentType } from 'react'
  const MeadowBlush: ComponentType<Record<string, unknown>>
  export default MeadowBlush
}

declare module '@originkit/ui/signature' {
  import type { CSSProperties, ComponentType } from 'react'
  export interface SignatureProps {
    text?: string
    ink?: string
    size?: number
    duration?: number
    stagger?: number
    delay?: number
    outline?: boolean
    inset?: number
    background?: string
    style?: CSSProperties
  }
  const Signature: ComponentType<SignatureProps>
  export default Signature
}

declare module '@originkit/ui/scribble-loop-nav' {
  import type { CSSProperties, ComponentType } from 'react'
  export interface ScribbleLoopNavProps {
    theme?: 'dark' | 'light'
    background?: string
    textColor?: string
    strokeColor?: string
    font?: CSSProperties
    items?: string[]
    active?: number
    size?: number
    gap?: number
    strokeWidth?: number
    speed?: number
    stretch?: number
    wobble?: number
    leave?: 'hide' | 'return' | 'stay'
    demo?: boolean
    advanced?: Record<string, number>
    style?: CSSProperties
  }
  const ScribbleLoopNav: ComponentType<ScribbleLoopNavProps>
  export default ScribbleLoopNav
}

declare module '@originkit/ui/terra-dusk' {
  import type { CSSProperties, ComponentType } from 'react'
  export interface TerraPin {
    id: string
    label: string
    lat: number
    lon: number
  }
  export interface TerraDuskProps {
    map?: string | { src?: string }
    background?: string
    stars?: number
    size?: number
    look?: { clouds?: number; lights?: number; atmosphere?: string }
    drag?: boolean
    hover?: number
    sun?: 'fixed' | 'cursor'
    sunAngle?: number
    daylight?: number
    speed?: number
    pins?: TerraPin[]
    activePinId?: string
    onSelectPin?: (id: string) => void
    style?: CSSProperties
  }
  const TerraDusk: ComponentType<TerraDuskProps>
  export default TerraDusk
}

declare module '@originkit/ui/stacked-carousel' {
  import type { CSSProperties, ComponentType } from 'react'
  export interface StackedCarouselProps {
    images?: string[]
    cardWidth?: number
    cardHeight?: number
    gap?: number
    speed?: number
    direction?: 'forward' | 'backward'
    camera?: { tilt?: number; angle?: number }
    onHoverChange?: (index: number) => void
    style?: CSSProperties
  }
  const StackedCarousel: ComponentType<StackedCarouselProps>
  export default StackedCarousel
}

declare module '@originkit/ui/holo-flip-badge' {
  import type { CSSProperties, ComponentType } from 'react'
  export interface HoloFlipBadgeProps {
    background?: string
    cardColor?: string
    holoTint?: string
    cardName?: string
    cardType?: string
    logo?: string | { src?: string }
    rarity?: number
    cardNumber?: string
    stats?: { label: string; value: number }[]
    image?: string | { src?: string }
    artworkBg?: string
    imageFit?: 'cover' | 'contain'
    imageSize?: number
    offsetX?: number
    offsetY?: number
    size?: number
    speed?: number
    swing?: number
    font?: Record<string, string | number>
    advanced?: Record<string, string | number | boolean>
    back?: {
      setName?: string
      edition?: string
      rarityLabel?: string
      flavour?: string
      illustrator?: string
    }
    style?: CSSProperties
  }
  const HoloFlipBadge: ComponentType<HoloFlipBadgeProps>
  export default HoloFlipBadge
}
