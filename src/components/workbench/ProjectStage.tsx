"use client";

import { useEffect, useState } from "react";
import { A11yReviewDemo } from "@/components/demos/A11yReviewDemo";
import { HeatmapDemo } from "@/components/demos/HeatmapDemo";
import { useWorkbenchStore } from "@/stores/workbench-store";

type StageDemoId = "heatmap" | "a11y";

const STAGE_TABS: Array<{ id: StageDemoId; label: string; meta: string }> = [
  {
    id: "heatmap",
    label: "뷰저블 히트맵",
    meta: "2024.06–현재 · Vue.js 2, Canvas API, Vuex, WebSocket, ECharts",
  },
  {
    id: "a11y",
    label: "Axium",
    meta: "2026.09–현재 · React 19, TypeScript, FastAPI, MySQL/MariaDB, RabbitMQ",
  },
];

function resolveHashTab(hash: string): StageDemoId | null {
  if (hash === "#demo-heatmap") return "heatmap";
  if (hash === "#demo-a11y") return "a11y";
  return null;
}

export function ProjectStage() {
  const setActiveDemo = useWorkbenchStore((state) => state.setActiveDemo);
  const [activeTab, setActiveTab] = useState<StageDemoId>("heatmap");

  function selectTab(next: StageDemoId) {
    setActiveTab(next);
    setActiveDemo(next);
  }

  useEffect(() => {
    function syncFromHash() {
      const matched = resolveHashTab(window.location.hash);
      if (matched) {
        setActiveTab(matched);
        setActiveDemo(matched);
      }
    }

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [setActiveDemo]);

  const currentIdx = STAGE_TABS.findIndex((tab) => tab.id === activeTab);
  const activeMeta = STAGE_TABS[currentIdx] ?? STAGE_TABS[0];

  return (
    <section aria-label="프로젝트 무대" className="flex flex-col">
      <div className="border-b border-[var(--wb-hairline)] bg-[var(--wb-panel)]">
        <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-6">
          <nav
            role="tablist"
            aria-label="프로젝트 선택"
            className="flex flex-wrap items-center gap-5 sm:gap-6"
          >
            {STAGE_TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectTab(tab.id)}
                  className={
                    isActive
                      ? "cursor-pointer border-b-2 border-[var(--wb-accent)] pb-1 text-sm font-bold text-[var(--wb-ink)]"
                      : "cursor-pointer border-b-2 border-transparent pb-1 text-sm text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)]"
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <span className="text-xs text-[var(--wb-muted)]">
            {activeMeta.meta}
          </span>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1040px] px-5 py-7 sm:px-6 sm:py-9">
        {activeTab === "heatmap" && <HeatmapDemo />}
        {activeTab === "a11y" && <A11yReviewDemo />}
      </div>

      <div className="border-t border-[var(--wb-hairline)]">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-4 px-5 py-3 text-xs text-[var(--wb-muted)] sm:px-6">
          <a
            href="mailto:tjdus3431@daum.net"
            className="transition-colors hover:text-[var(--wb-ink)]"
          >
            tjdus3431@daum.net
          </a>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                const prevIdx =
                  (currentIdx - 1 + STAGE_TABS.length) % STAGE_TABS.length;
                selectTab(STAGE_TABS[prevIdx].id);
              }}
              className="cursor-pointer border-b border-transparent pb-0.5 text-[var(--wb-ink)] transition-colors hover:border-[var(--wb-accent)]"
            >
              이전
            </button>
            <span className="font-mono">
              {currentIdx + 1} / {STAGE_TABS.length}
            </span>
            <button
              type="button"
              onClick={() => {
                const nextIdx = (currentIdx + 1) % STAGE_TABS.length;
                selectTab(STAGE_TABS[nextIdx].id);
              }}
              className="cursor-pointer border-b border-transparent pb-0.5 text-[var(--wb-ink)] transition-colors hover:border-[var(--wb-accent)]"
            >
              다음
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
