"use client";

import { useEffect, useState } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { ArrowUpRight, Plus } from "lucide-react";
import { A11yReviewDemo } from "@/components/demos/A11yReviewDemo";
import { HeatmapDemo } from "@/components/demos/HeatmapDemo";
import { ProjectDetailModal } from "@/components/workbench/ProjectDetailModal";
import { ProjectScreenPreview } from "@/components/workbench/ProjectScreenPreview";
import { TechStack } from "@/components/workbench/TechStack";
import {
  getArchiveProject,
  getScreenSourceMeta,
  type ArchiveProjectId,
} from "@/lib/mock-data";
import { useWorkbenchStore } from "@/stores/workbench-store";

type StageDemoId = "heatmap" | "a11y";

// 탭 이름·기간·스택도 경력 목록과 같은 프로젝트 레코드에서 읽는다.
const STAGE_TABS = (
  [
    { id: "heatmap", projectId: "heatmap" },
    { id: "a11y", projectId: "a11y-service" },
  ] satisfies Array<{ id: StageDemoId; projectId: ArchiveProjectId }>
).map((tab) => {
  const project = getArchiveProject(tab.projectId);
  return {
    ...tab,
    label: project.name.split(" · ")[0],
    period: project.period,
    stack: project.stack,
  };
});

// 데모 아래 화면 썸네일. 누르면 화면만 크게 보는 모달을 연다 (출처 배지·설명은 모달이 그대로 보여 준다).
function ProjectScreens({ projectId }: { projectId: ArchiveProjectId }) {
  const project = getArchiveProject(projectId);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      aria-label={`${project.name} 화면`}
      className="mt-10 border-t border-[var(--wb-hairline)] pt-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-sm font-bold text-[var(--wb-ink)]">
          화면 {project.screens.length}장
        </h3>
        {project.serviceUrl && (
          <a
            href={project.serviceUrl}
            target="_blank"
            rel="noreferrer"
            className="-my-1 inline-flex items-center gap-1 py-1 text-xs font-medium text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] hover:underline"
          >
            <span>공식 서비스 보기</span>
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        )}
      </div>

      <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {project.screens.map((screen, index) => {
          const sourceMeta = getScreenSourceMeta(screen.sourceKind);
          return (
            <li key={screen.id}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="block w-full cursor-pointer overflow-hidden border border-[var(--wb-hairline)] bg-[var(--wb-panel)] text-left transition-colors hover:border-[var(--wb-accent)]"
              >
                <ProjectScreenPreview
                  screenId={screen.id}
                  title={screen.title}
                  imageSrc={screen.imageSrc}
                  imageFit={screen.imageFit}
                  sizes="(max-width: 640px) 100vw, 330px"
                />
                <span className="flex items-center gap-1.5 border-t border-[var(--wb-hairline)] px-2.5 py-1.5 text-xs font-medium text-[var(--wb-ink)]">
                  <span className="shrink-0 font-mono text-[var(--wb-muted)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate">{screen.title}</span>
                  {sourceMeta.shortTag && (
                    <span className="ml-auto shrink-0 text-[var(--wb-warn)]">
                      {sourceMeta.shortTag}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {openIndex !== null && (
        <ProjectDetailModal
          project={project}
          screensOnly
          initialScreenIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}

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

            <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[var(--wb-muted)]">
              <span>{activeMeta.period}</span>
              <TechStack stack={activeMeta.stack} />
            </span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1040px] px-5 py-7 sm:px-6 sm:py-9">
          <TabsPrimitive.Content value="heatmap">
            <HeatmapDemo />
            <ProjectScreens projectId="heatmap" />
          </TabsPrimitive.Content>
          <TabsPrimitive.Content value="a11y">
            <A11yReviewDemo />
            <ProjectScreens projectId="a11y-service" />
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
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[var(--wb-muted)]">
                    <span>{tab.period}</span>
                    <TechStack stack={tab.stack} />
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
