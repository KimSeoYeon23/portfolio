"use client";

import { useEffect } from "react";
import { useWorkbenchStore } from "@/stores/workbench-store";

export function ThemeSync() {
  const theme = useWorkbenchStore((state) => state.theme);

  useEffect(() => {
    useWorkbenchStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
  }, [theme]);

  return null;
}
