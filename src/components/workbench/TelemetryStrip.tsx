"use client";

import { Moon, Sun } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useWorkbenchStore } from "@/stores/workbench-store";

export function TelemetryStrip() {
  const theme = useWorkbenchStore((state) => state.theme);
  const setTheme = useWorkbenchStore((state) => state.setTheme);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--wb-hairline)] bg-[var(--wb-canvas)]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
        <a
          href="#top"
          className="text-sm font-bold tracking-tight text-[var(--wb-ink)] transition-colors hover:text-[var(--wb-accent)]"
        >
          김서연
        </a>

        <div className="flex items-center gap-5 text-xs">
          <a
            href="https://github.com/KimSeoYeon23"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] hover:underline"
          >
            GitHub
          </a>
          <a
            href="https://kimseoyeon23.github.io/"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] hover:underline"
          >
            Blog
          </a>
          <a
            href="mailto:tjdus3431@daum.net"
            className="text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] hover:underline"
          >
            Email
          </a>
          <div className="flex items-center gap-2 border-l border-[var(--wb-hairline)] pl-4">
            <Sun
              className={
                theme === "light"
                  ? "size-3.5 text-[var(--wb-ink)]"
                  : "size-3.5 text-[var(--wb-muted)]"
              }
              aria-hidden="true"
            />
            <Switch
              id="theme-mode-switch"
              checked={theme === "dark"}
              onCheckedChange={(checked) =>
                setTheme(checked ? "dark" : "light")
              }
              aria-label={
                theme === "dark" ? "라이트 테마로 전환" : "다크 테마로 전환"
              }
            />
            <Moon
              className={
                theme === "dark"
                  ? "size-3.5 text-[var(--wb-ink)]"
                  : "size-3.5 text-[var(--wb-muted)]"
              }
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
