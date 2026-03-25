import { create } from 'zustand';

interface MultiverseStore {
  selectedUniverseId: string | null;
  setSelectedUniverse: (id: string | null) => void;
  graphLayout: "force" | "tree" | "radial";
  setGraphLayout: (l: "force" | "tree" | "radial") => void;
  showPruned: boolean;
  toggleShowPruned: () => void;
  highlightedPath: string[];
  setHighlightedPath: (ids: string[]) => void;
  viewMode: 'standard' | 'yggdrasil';
  setViewMode: (mode: 'standard' | 'yggdrasil') => void;
}

export const useMultiverseStore = create<MultiverseStore>((set) => ({
  selectedUniverseId: null,
  setSelectedUniverse: (id) => set({ selectedUniverseId: id }),
  graphLayout: "force",
  setGraphLayout: (l) => set({ graphLayout: l }),
  showPruned: true,
  toggleShowPruned: () => set((state) => ({ showPruned: !state.showPruned })),
  highlightedPath: [],
  setHighlightedPath: (ids) => set({ highlightedPath: ids }),
  viewMode: 'yggdrasil',
  setViewMode: (mode) => set({ viewMode: mode }),
}));
