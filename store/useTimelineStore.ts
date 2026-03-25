import { create } from 'zustand';

interface TimelineStore {
  activePhase: number | null;
  setActivePhase: (p: number | null) => void;
  activeEventId: string | null;
  setActiveEventId: (id: string | null) => void;
  filters: {
    severity: string[];
    type: string[];
    universeId: string | null;
  };
  setFilter: (key: string, value: any) => void;
  resetFilters: () => void;
  scrollPosition: number;
  setScrollPosition: (n: number) => void;
}

export const useTimelineStore = create<TimelineStore>((set) => ({
  activePhase: null,
  setActivePhase: (p) => set({ activePhase: p }),
  activeEventId: null,
  setActiveEventId: (id) => set({ activeEventId: id }),
  filters: {
    severity: [],
    type: [],
    universeId: null,
  },
  setFilter: (key, value) => set((state) => ({ filters: { ...state.filters, [key]: value } })),
  resetFilters: () => set({ filters: { severity: [], type: [], universeId: null } }),
  scrollPosition: 0,
  setScrollPosition: (n) => set({ scrollPosition: n }),
}));
