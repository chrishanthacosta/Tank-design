import { create } from 'zustand';
import { DESIGN } from '../design/kachchimaduwa';
import type { PartId } from '../design/geometry';

export type PresetKey = 'iso' | 'plan' | 'us' | 'ds' | 'sectionInlet' | 'sectionOutlet';

export type Selection = {
  partId: PartId;
  unitIndex?: number;
  note?: string;
} | null;

type ViewerState = {
  preset: PresetKey;
  waterRL: number;
  selection: Selection;
  hoverPartId: PartId | null;
  showRLLabels: boolean;
  showDimLabels: boolean;
  xray: boolean;
  exploded: boolean;
  aboutOpen: boolean;
  setPreset: (p: PresetKey) => void;
  setWaterRL: (rl: number) => void;
  setH: (H: number) => void;
  setSelection: (s: Selection) => void;
  setHover: (p: PartId | null) => void;
  toggleRLLabels: () => void;
  toggleDimLabels: () => void;
  toggleXray: () => void;
  toggleExploded: () => void;
  setAboutOpen: (open: boolean) => void;
};

const defaultWaterRL = DESIGN.levels.crestFSL;

export const useViewerStore = create<ViewerState>((set) => ({
  preset: 'iso',
  waterRL: defaultWaterRL,
  selection: null,
  hoverPartId: null,
  showRLLabels: true,
  showDimLabels: true,
  xray: false,
  exploded: false,
  aboutOpen: false,
  setPreset: (p) => set({ preset: p }),
  setWaterRL: (rl) => set({ waterRL: rl }),
  setH: (H) => set({ waterRL: DESIGN.levels.crestFSL + H }),
  setSelection: (s) => set({ selection: s }),
  setHover: (p) => set({ hoverPartId: p }),
  toggleRLLabels: () => set((s) => ({ showRLLabels: !s.showRLLabels })),
  toggleDimLabels: () => set((s) => ({ showDimLabels: !s.showDimLabels })),
  toggleXray: () => set((s) => ({ xray: !s.xray })),
  toggleExploded: () => set((s) => ({ exploded: !s.exploded })),
  setAboutOpen: (open) => set({ aboutOpen: open }),
}));
