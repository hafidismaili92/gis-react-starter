import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface UIState {
  sidebarCollapsed: boolean;
  layerPanelOpen: boolean;
  theme: 'light' | 'dark';
  globalLoading: boolean;

  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleLayerPanel: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setGlobalLoading: (loading: boolean) => void;
}

export const useUIStore = create<UIState>()(
  devtools(
    (set) => ({
      sidebarCollapsed: false,
      layerPanelOpen: true,
      theme: 'light',
      globalLoading: false,

      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
      toggleLayerPanel: () => set((s) => ({ layerPanelOpen: !s.layerPanelOpen })),
      setTheme: (theme) => set({ theme }),
      setGlobalLoading: (loading) => set({ globalLoading: loading }),
    }),
    { name: 'UIStore' },
  ),
);
