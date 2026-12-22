import { create } from "zustand";
import { persist } from "zustand/middleware";

export type WorkbenchTheme = "dark" | "light";

export type WorkbenchState = {
  theme: WorkbenchTheme;
  setTheme: (theme: WorkbenchTheme) => void;
};

export const useWorkbenchStore = create<WorkbenchState>()(
  persist(
    (set) => ({
      theme: "light",
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "wb-portfolio-theme",
      skipHydration: true,
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);
