import { create } from 'zustand';
import type { DestinationId } from '../data/portfolio';
import { initialQuality, type Quality } from '../data/quality';

interface ExperienceState {
  selected: DestinationId | null;
  mode: 'guided' | 'free';
  quality: Quality;
  paused: boolean;
  resetToken: number;
  select: (id: DestinationId) => void;
  overview: () => void;
  setMode: (mode: 'guided' | 'free') => void;
  setQuality: (quality: Quality) => void;
  togglePaused: () => void;
}

export const useExperience = create<ExperienceState>((set) => ({
  selected: null, mode: 'guided', quality: initialQuality(), paused: false, resetToken: 0,
  select: (selected) => set({ selected, mode: 'guided' }),
  overview: () => set(s => ({ selected: null, resetToken: s.resetToken + 1 })),
  setMode: (mode) => set({ mode }),
  setQuality: (quality) => set({ quality }),
  togglePaused: () => set(s => ({ paused: !s.paused })),
}));
