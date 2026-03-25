import { create } from 'zustand';

export interface NexusAlert {
  id: string;
  message: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | "OMEGA";
  timestamp: string;
}

interface AppStore {
  isBooting: boolean;
  setBooting: (v: boolean) => void;
  activeClassification: "SACRED" | "RESTRICTED" | "TOP_SECRET";
  setClassification: (c: "SACRED" | "RESTRICTED" | "TOP_SECRET") => void;
  nexusAlerts: NexusAlert[];
  addAlert: (a: NexusAlert) => void;
  dismissAlert: (id: string) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  isBooting: true,
  setBooting: (v) => set({ isBooting: v }),
  activeClassification: "SACRED",
  setClassification: (c) => set({ activeClassification: c }),
  nexusAlerts: [],
  addAlert: (a) => set((state) => ({ nexusAlerts: [...state.nexusAlerts, a] })),
  dismissAlert: (id) => set((state) => ({ nexusAlerts: state.nexusAlerts.filter((a) => a.id !== id) })),
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
}));
