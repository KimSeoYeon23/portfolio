"use client";

import { useEffect, useState } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { Plus } from "lucide-react";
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

// 해시로 탭을 바꾸고 데모로 스크롤. behavior를 지정하지 않아 CSS scroll-behavior(감속 모드 포함)를 따른다.
export function goToStageDemo(anchor: string) {
  window.location.hash = anchor;
  window.dispatchEvent(new HashChangeEvent("hashchange"));
  window.requestAnimationFrame(() => {
    document.querySelector(anchor)?.scrollIntoView({ block: "start" });
  });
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

  const activeMeta =
    STAGE_TABS.find((tab) => tab.id === activeTab) ?? STAGE_TABS[0];

  return (
    <section aria-label="프로젝트 무대">
      <TabsPrimitive.Root
        value={activeTab}
        onValueChange={(next) => selectTab(next as StageDemoId)}
        className="flex flex-col"
      >
        <div className="border-b border-[var(--wb-hairline)] bg-[var(--wb-panel)]">
          <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-6">
            <TabsPrimitive.List
              aria-label="프로젝트 선택"
              className="flex flex-wrap items-center gap-5 sm:gap-6"
            >
              {STAGE_TABS.map((tab) => (
                <TabsPrimitive.Trigger
                  key={tab.id}
                  value={tab.id}
                  className="cursor-pointer border-b-2 border-transparent pb-1 text-sm text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] data-[state=active]:border-[var(--wb-accent)] data-[state=active]:font-bold data-[state=active]:text-[var(--wb-ink)]"
                >
                  {tab.label}
                </TabsPrimitive.Trigger>
              ))}
            </TabsPrimitive.List>

            <span className="text-xs text-[var(--wb-muted)]">
              {activeMeta.meta}
            </span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1040px] px-5 py-7 sm:px-6 sm:py-9">
          <TabsPrimitive.Content value="heatmap">
            <HeatmapDemo />
          </TabsPrimitive.Content>
          <TabsPrimitive.Content value="a11y">
            <A11yReviewDemo />
          </TabsPrimitive.Content>

          {/* 지금 열려 있지 않은 프로젝트는 한 줄로 접어 두고, 누르면 그 데모로 전환·스크롤한다 */}
          <div className="mt-10">
            {STAGE_TABS.filter((tab) => tab.id !== activeTab).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => goToStageDemo(`#demo-${tab.id}`)}
                aria-label={`${tab.label} 프로젝트 열기`}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 border-t border-[var(--wb-hairline)] py-5 text-left"
              >
                <span className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="text-base font-bold tracking-tight text-[var(--wb-muted)] transition-colors group-hover:text-[var(--wb-ink)]">
                    {tab.label}
                  </span>
                  <span className="text-xs text-[var(--wb-muted)]">
                    {tab.meta}
                  </span>
                </span>
                <Plus
                  className="size-4 shrink-0 text-[var(--wb-muted)] transition-colors group-hover:text-[var(--wb-ink)]"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </TabsPrimitive.Root>
    </section>
  );
}
