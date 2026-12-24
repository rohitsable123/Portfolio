import { create } from 'zustand';
import { LOCATIONS } from '../data/locations';
import type { CameraState, LocationId, ThemeMode } from '../data/types';

export interface LightboxItem {
  title: string;
  subtitle: string;
  imageUrl: string | null;
  placeholderNote: string;
}

interface WorldStore {
  // Camera & navigation
  cameraState: CameraState;
  activeLocation: LocationId | null;
  hoveredLocation: LocationId | null;
  selectedLocationIndex: number; // used by keyboard E / arrow cycling
  resetCounter: number;

  // Panel / selection state
  selectedProjectId: string | null;
  selectedSkillId: string | null;
  lightboxItem: LightboxItem | null;
  panelExpanded: boolean;

  // Session progress
  visitedLocations: LocationId[];
  loadingComplete: boolean;
  worldReady: boolean;

  // Modes & overlays
  theme: ThemeMode;
  recruiterMode: boolean;
  settingsOpen: boolean;
  terminalOpen: boolean;
  helpOpen: boolean;
  secretOpen: boolean;
  fallback2D: boolean;
  keyboardEnabled: boolean;
  highQuality: boolean;

  // Sound (disabled by default)
  soundEnabled: boolean;
  soundVolume: number;

  // Guided Tour
  tourActive: boolean;
  tourPaused: boolean;
  tourStep: number;

  // Actions
  setCameraState: (state: CameraState) => void;
  focusLocation: (id: LocationId) => void;
  returnToOverview: () => void;
  resetCamera: () => void;
  setHoveredLocation: (id: LocationId | null) => void;
  cycleHighlightLocation: (dir: 1 | -1) => void;

  setSelectedProjectId: (id: string | null) => void;
  setSelectedSkillId: (id: string | null) => void;
  setPanelExpanded: (expanded: boolean) => void;
  openLightbox: (item: LightboxItem) => void;
  closeLightbox: () => void;

  setLoadingComplete: (val: boolean) => void;
  setWorldReady: (val: boolean) => void;

  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  setRecruiterMode: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  setTerminalOpen: (open: boolean) => void;
  setHelpOpen: (open: boolean) => void;
  setSecretOpen: (open: boolean) => void;
  setFallback2D: (val: boolean) => void;
  setKeyboardEnabled: (val: boolean) => void;
  setHighQuality: (val: boolean) => void;

  toggleSound: () => void;
  setSoundVolume: (vol: number) => void;

  startTour: () => void;
  stopTour: () => void;
  toggleTourPause: () => void;
  nextTourStep: () => void;
  prevTourStep: () => void;
}

export const useWorldStore = create<WorldStore>((set, get) => ({
  cameraState: 'OVERVIEW',
  activeLocation: null,
  hoveredLocation: null,
  selectedLocationIndex: 0,
  resetCounter: 0,

  selectedProjectId: null,
  selectedSkillId: null,
  lightboxItem: null,
  panelExpanded: false,

  visitedLocations: [],
  loadingComplete: false,
  worldReady: false,

  theme: 'day',
  recruiterMode: false,
  settingsOpen: false,
  terminalOpen: false,
  helpOpen: false,
  secretOpen: false,
  fallback2D: false,
  keyboardEnabled: true,
  highQuality: true,

  soundEnabled: false,
  soundVolume: 0.25,

  tourActive: false,
  tourPaused: false,
  tourStep: 0,

  setCameraState: (cameraState) => set({ cameraState }),

  focusLocation: (id) => {
    const idx = LOCATIONS.findIndex((l) => l.id === id);
    const { visitedLocations } = get();
    const nextVisited = visitedLocations.includes(id)
      ? visitedLocations
      : [...visitedLocations, id];
    set({
      activeLocation: id,
      selectedLocationIndex: idx >= 0 ? idx : 0,
      cameraState: 'TRANSITIONING',
      visitedLocations: nextVisited,
      selectedProjectId: null,
      panelExpanded: false,
      settingsOpen: false,
      helpOpen: false,
      terminalOpen: false,
    });
  },

  returnToOverview: () => {
    set({
      activeLocation: null,
      selectedProjectId: null,
      panelExpanded: false,
      cameraState: 'RETURNING',
      tourActive: false,
      tourPaused: false,
    });
  },

  resetCamera: () => {
    set((s) => ({
      activeLocation: null,
      selectedProjectId: null,
      panelExpanded: false,
      cameraState: 'RETURNING',
      tourActive: false,
      tourPaused: false,
      resetCounter: s.resetCounter + 1,
    }));
  },

  setHoveredLocation: (hoveredLocation) => set({ hoveredLocation }),

  cycleHighlightLocation: (dir) => {
    const next =
      (get().selectedLocationIndex + dir + LOCATIONS.length) % LOCATIONS.length;
    set({
      selectedLocationIndex: next,
      hoveredLocation: LOCATIONS[next].id,
    });
  },

  setSelectedProjectId: (selectedProjectId) => set({ selectedProjectId }),
  setSelectedSkillId: (selectedSkillId) => set({ selectedSkillId }),
  setPanelExpanded: (panelExpanded) => set({ panelExpanded }),
  openLightbox: (lightboxItem) => set({ lightboxItem }),
  closeLightbox: () => set({ lightboxItem: null }),

  setLoadingComplete: (loadingComplete) => set({ loadingComplete }),
  setWorldReady: (worldReady) => set({ worldReady }),

  toggleTheme: () => {
    const next: ThemeMode = get().theme === 'night' ? 'day' : 'night';
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('light', next === 'day');
      document.documentElement.classList.toggle('dark', next === 'night');
    }
    set({ theme: next });
  },

  setTheme: (theme) => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('light', theme === 'day');
      document.documentElement.classList.toggle('dark', theme === 'night');
    }
    set({ theme });
  },

  setRecruiterMode: (recruiterMode) =>
    set({
      recruiterMode,
      tourActive: recruiterMode ? false : get().tourActive,
      settingsOpen: false,
      helpOpen: false,
      terminalOpen: false,
    }),

  setSettingsOpen: (settingsOpen) =>
    set({
      settingsOpen,
      ...(settingsOpen ? { helpOpen: false, terminalOpen: false } : {}),
    }),
  setTerminalOpen: (terminalOpen) =>
    set({
      terminalOpen,
      ...(terminalOpen ? { settingsOpen: false, helpOpen: false, panelExpanded: false } : {}),
    }),
  setHelpOpen: (helpOpen) =>
    set({
      helpOpen,
      ...(helpOpen ? { settingsOpen: false, terminalOpen: false } : {}),
    }),
  setSecretOpen: (secretOpen) => set({ secretOpen }),
  setFallback2D: (fallback2D) => set({ fallback2D }),
  setKeyboardEnabled: (keyboardEnabled) => set({ keyboardEnabled }),
  setHighQuality: (highQuality) => set({ highQuality }),

  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
  setSoundVolume: (soundVolume) => set({ soundVolume }),

  startTour: () => {
    const first = LOCATIONS[0].id;
    const { visitedLocations } = get();
    const nextVisited = visitedLocations.includes(first)
      ? visitedLocations
      : [...visitedLocations, first];
    set({
      tourActive: true,
      tourPaused: false,
      tourStep: 0,
      recruiterMode: false,
      settingsOpen: false,
      terminalOpen: false,
      helpOpen: false,
      activeLocation: first,
      selectedProjectId: null,
      panelExpanded: false,
      cameraState: 'TRANSITIONING',
      visitedLocations: nextVisited,
    });
  },

  stopTour: () => set({ tourActive: false, tourPaused: false }),

  toggleTourPause: () => set((s) => ({ tourPaused: !s.tourPaused })),

  nextTourStep: () => {
    const nextStep = get().tourStep + 1;
    if (nextStep >= LOCATIONS.length) {
      set({
        tourActive: false,
        tourPaused: false,
        activeLocation: null,
        cameraState: 'RETURNING',
      });
      return;
    }
    const id = LOCATIONS[nextStep].id;
    const { visitedLocations } = get();
    const nextVisited = visitedLocations.includes(id)
      ? visitedLocations
      : [...visitedLocations, id];
    set({
      tourStep: nextStep,
      activeLocation: id,
      selectedProjectId: null,
      panelExpanded: false,
      cameraState: 'TRANSITIONING',
      visitedLocations: nextVisited,
    });
  },

  prevTourStep: () => {
    const prevStep = Math.max(0, get().tourStep - 1);
    const id = LOCATIONS[prevStep].id;
    set({
      tourStep: prevStep,
      activeLocation: id,
      selectedProjectId: null,
      panelExpanded: false,
      cameraState: 'TRANSITIONING',
    });
  },
}));
