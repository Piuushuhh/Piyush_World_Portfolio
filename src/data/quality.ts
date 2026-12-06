export type Quality = 'high' | 'medium' | 'low';
export const qualityPresets = {
  high: { dpr: 1.75, stars: 2400, segments: 64 },
  medium: { dpr: 1.25, stars: 1300, segments: 40 },
  low: { dpr: 1, stars: 650, segments: 24 },
} as const;

export function initialQuality(): Quality {
  if (typeof window === 'undefined') return 'medium';
  return window.matchMedia('(max-width: 760px), (pointer: coarse)').matches ? 'low' : 'medium';
}
