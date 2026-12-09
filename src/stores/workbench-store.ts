import { create } from "zustand";
import { persist } from "zustand/middleware";

export type WorkbenchTheme = "dark" | "light";
export type DemoId = "heatmap" | "a11y" | "state-perf";

export type HeatmapTelemetry = {
  mode: "before" | "after";
  fps: number;
  frameMs: number;
  eventsPerSec: number;
  groupCount: number;
};

export type A11yTelemetry = {
  completedSteps: number;
  totalSteps: number;
  lockedCount: number;
  totalItems: number;
  reReviewCount: number;
};

export type StatePerfTelemetry = {
  dirtyCount: number;
  totalPages: number;
  contrastRatio: number | null;
};

export type WorkbenchState = {
  theme: WorkbenchTheme;
  activeDemo: DemoId;
  heatmap: HeatmapTelemetry;
  a11y: A11yTelemetry;
  statePerf: StatePerfTelemetry;
  setTheme: (theme: WorkbenchTheme) => void;
  toggleTheme: () => void;
  setActiveDemo: (demo: DemoId) => void;
  updateHeatmapTelemetry: (next: Partial<HeatmapTelemetry>) => void;
  updateA11yTelemetry: (next: Partial<A11yTelemetry>) => void;
  updateStatePerfTelemetry: (next: Partial<StatePerfTelemetry>) => void;
};

export const useWorkbenchStore = create<WorkbenchState>()(
  persist(
    (set) => ({
      theme: "light",
      activeDemo: "a11y",
      heatmap: {
        mode: "after",
        fps: 60,
        frameMs: 4.2,
        eventsPerSec: 500,
        groupCount: 1,
      },
      a11y: {
        completedSteps: 5,
        totalSteps: 5,
        lockedCount: 0,
        totalItems: 4,
        reReviewCount: 0,
      },
      statePerf: {
        dirtyCount: 0,
        totalPages: 4,
        contrastRatio: 7.56,
      },
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      setActiveDemo: (activeDemo) => set({ activeDemo }),
      updateHeatmapTelemetry: (next) =>
        set((state) => ({ heatmap: { ...state.heatmap, ...next } })),
      updateA11yTelemetry: (next) =>
        set((state) => ({ a11y: { ...state.a11y, ...next } })),
      updateStatePerfTelemetry: (next) =>
        set((state) => ({ statePerf: { ...state.statePerf, ...next } })),
    }),
    {
      name: "wb-portfolio-theme",
      skipHydration: true,
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);
