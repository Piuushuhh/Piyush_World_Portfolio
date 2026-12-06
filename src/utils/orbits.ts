import type { Destination } from '../data/portfolio.ts';

export function orbitalPosition(body: Pick<Destination, 'orbit' | 'phase' | 'speed' | 'inclination'>, time: number): [number, number, number] {
  const angle = body.phase + time * body.speed;
  return [Math.cos(angle) * body.orbit, Math.sin(angle) * body.orbit * Math.sin(body.inclination), Math.sin(angle) * body.orbit * Math.cos(body.inclination)];
}

export function focusDistance(radius: number, aspect: number): number {
  return Math.max(4, radius * (aspect < 0.8 ? 8 : 6));
}
