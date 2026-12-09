"use client";

import { Moon, Sun } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { HERO_METRICS } from "@/lib/mock-data";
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
            className="-my-2 py-2 text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] hover:underline"
          >
            GitHub
          </a>
          <a
            href="https://kimseoyeon23.github.io/"
            target="_blank"
            rel="noreferrer"
            className="-my-2 py-2 text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] hover:underline"
          >
            Blog
          </a>
          <a
            href="mailto:tjdus3431@daum.net"
            className="-my-2 py-2 text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] hover:underline"
          >
            Email
          </a>
          {/* 아이콘까지 눌러도 스위치가 토글되도록 label로 감싼다 */}
          <label
            htmlFor="theme-mode-switch"
            className="flex cursor-pointer items-center gap-2 border-l border-[var(--wb-hairline)] pl-4"
          >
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
          </label>
        </div>
      </div>

      {/* 대표 수치 줄. 한 줄에 다 들어가지 않는 좁은 화면에서는 숨긴다 */}
      <div className="hidden border-t border-[var(--wb-hairline)] lg:block">
        <dl className="mx-auto flex max-w-[1040px] flex-wrap gap-x-6 gap-y-1 px-5 py-2 text-xs sm:px-6">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex items-baseline gap-1.5">
              <dt className="text-[var(--wb-muted)]">{metric.label}</dt>
              <dd className="font-mono font-medium text-[var(--wb-ink)]">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
