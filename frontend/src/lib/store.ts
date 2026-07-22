import { create } from 'zustand';

interface AppState {
  activeScenarioId: string | null;
  setActiveScenarioId: (id: string | null) => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  selectedRegion: string | null;
  setSelectedRegion: (region: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeScenarioId: null,
  setActiveScenarioId: (id) => set({ activeScenarioId: id }),
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  selectedRegion: null,
  setSelectedRegion: (region) => set({ selectedRegion: region }),
}));
