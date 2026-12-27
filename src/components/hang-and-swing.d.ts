export type Feel = { duration: number; softStart: number; jump: number; swing: number }
export type Carousel = { go(i: number): void; next(): void; prev(): void; readonly index: number; feel: Feel; destroy(): void }
export type CarouselOptions = {
  feel?: Partial<Feel>
  label?: string
  start?: number
  controls?: boolean
  prev?: HTMLElement
  next?: HTMLElement
}
export const FEEL: Feel
export function hangAndSwing(stage: HTMLElement | null, options?: CarouselOptions): Carousel
