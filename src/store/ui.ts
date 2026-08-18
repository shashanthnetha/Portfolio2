import { create } from 'zustand';

export type CursorVariant = 'default' | 'hover' | 'drag' | 'view' | 'text';

interface UIState {
  appReady: boolean;
  cursorVariant: CursorVariant;
  activeProjectId: string | null;
  activeSection: string;
  soundEnabled: boolean;
  scrollProgress: number;
  setAppReady: (ready: boolean) => void;
  setCursorVariant: (variant: CursorVariant) => void;
  setActiveProjectId: (id: string | null) => void;
  setActiveSection: (section: string) => void;
  toggleSound: () => void;
  setScrollProgress: (progress: number) => void;
}

export const useUIStore = create<UIState>((set) => ({
  appReady: false,
  cursorVariant: 'default',
  activeProjectId: null,
  activeSection: 'intro',
  soundEnabled: false,
  scrollProgress: 0,
  setAppReady: (ready) => set({ appReady: ready }),
  setCursorVariant: (variant) => set({ cursorVariant: variant }),
  setActiveProjectId: (id) => set({ activeProjectId: id }),
  setActiveSection: (section) => set({ activeSection: section }),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
}));
