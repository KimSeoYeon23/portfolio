"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Info,
  Layers,
  Monitor,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EditorialSummaryBlock } from "@/components/workbench/EditorialSummary";
import { ProjectScreenPreview } from "@/components/workbench/ProjectScreenPreview";
import { goToStageDemo } from "@/components/workbench/ProjectStage";
import {
  getScreenSourceMeta,
  type ArchiveProject,
  type ScreenSourceKind,
} from "@/lib/mock-data";
import { splitSummaryItems } from "@/lib/text-format";

function formatScreenIndex(index: number, total: number) {
  const current = String(index + 1).padStart(2, "0");
  const all = String(total).padStart(2, "0");
  return `${current} / ${all}`;
}

// ponytail: 모달 안의 a/button만 순환. 입력 필드가 생기면 셀렉터에 추가.
function trapTabFocus(event: KeyboardEvent, container: HTMLElement | null) {
  if (!container) return;
  const focusables = Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  );
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;
  const isInside = active instanceof Node && container.contains(active);
  if (event.shiftKey && (!isInside || active === first || active === container)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (!isInside || active === last)) {
    event.preventDefault();
    first.focus();
  }
}

function SourceOriginIcon({ sourceKind }: { sourceKind?: ScreenSourceKind }) {
  if (sourceKind === "public-service") {
    return <Globe className="size-3" aria-hidden="true" />;
  }
  if (sourceKind === "local-app") {
    return <Monitor className="size-3" aria-hidden="true" />;
  }
  return <Layers className="size-3" aria-hidden="true" />;
}

export function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ArchiveProject;
  onClose: () => void;
}) {
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const screenCount = project.screens.length;
  const activeScreen = project.screens[activeScreenIndex] ?? project.screens[0];
  const sourceMeta = getScreenSourceMeta(activeScreen.sourceKind);
  const hasMixedSources =
    project.screens.some(
      (screen) => getScreenSourceMeta(screen.sourceKind).isSample
    ) &&
    project.screens.some(
      (screen) => !getScreenSourceMeta(screen.sourceKind).isSample
    );
  const hasActions = Boolean(
    project.liveDemoAnchor || project.serviceUrl || project.githubUrl
  );
  const stackItems = project.stack
    .split("·")
    .map((item) => item.trim())
    .filter(Boolean);
  const problemItems = splitSummaryItems(project.problem, "sentences");
  const solutionItems = splitSummaryItems(project.solution, "sentences");
  const resultItems = splitSummaryItems(project.result, "results");

  // 마운트 시 1회: 열기 직전 포커스를 기억했다가 닫힐 때 되돌린다.
  useEffect(() => {
    const opener =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    dialogRef.current?.focus();
    return () => opener?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "Tab") {
        trapTabFocus(event, dialogRef.current);
        return;
      }
      if (screenCount <= 1) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveScreenIndex((prev) => (prev - 1 + screenCount) % screenCount);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveScreenIndex((prev) => (prev + 1) % screenCount);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, screenCount]);

  function handlePrevScreen() {
    setActiveScreenIndex((prev) => (prev - 1 + screenCount) % screenCount);
  }

  function handleNextScreen() {
    setActiveScreenIndex((prev) => (prev + 1) % screenCount);
  }

  function handleGoToLiveDemo() {
    const anchor = project.liveDemoAnchor;
    if (!anchor) return;
    onClose();
    goToStageDemo(anchor);
  }

  return (
    <div
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        style={{ outline: "none" }}
        className="flex max-h-[90dvh] w-full max-w-[1140px] flex-col overflow-hidden rounded-lg border border-[var(--wb-hairline)] bg-[var(--wb-panel)] text-[var(--wb-ink)] shadow-2xl lg:max-h-[min(90dvh,820px)]"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[var(--wb-hairline)] bg-[var(--wb-panel)] px-5 py-3.5 sm:px-6">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--wb-muted)]">
              <Badge variant="outline">{project.companyLabel}</Badge>
              <span className="font-mono">{project.period}</span>
            </div>
            <h3
              id="project-modal-title"
              className="text-base font-bold tracking-tight text-[var(--wb-ink)] sm:text-lg"
            >
              {project.name}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden items-center gap-2 font-mono text-xs text-[var(--wb-muted)] lg:flex">
              {screenCount > 1 && <span>← → 화면 전환 ·</span>}
              <span>ESC 닫기</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="프로젝트 상세 닫기"
              className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--wb-hairline)] bg-[var(--wb-elevated)] text-[var(--wb-muted)] transition-colors hover:border-[var(--wb-accent)] hover:text-[var(--wb-ink)]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[minmax(0,1.28fr)_minmax(360px,1fr)] lg:overflow-hidden">
          <div className="flex flex-col justify-between gap-2.5 bg-[var(--wb-canvas)] p-4 sm:p-5 lg:min-h-0 lg:overflow-y-auto">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--wb-accent)]">
                    {formatScreenIndex(activeScreenIndex, screenCount)}
                  </span>
                  <Badge
                    variant={
                      sourceMeta.isSample
                        ? "warn"
                        : activeScreen.sourceKind === "public-service"
                          ? "pass"
                          : "outline"
                    }
                  >
                    <SourceOriginIcon sourceKind={activeScreen.sourceKind} />
                    <span>{sourceMeta.badgeLabel}</span>
                  </Badge>
                </div>

                {screenCount > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrevScreen}
                      aria-label="이전 화면"
                      className="inline-flex size-7 cursor-pointer items-center justify-center rounded border border-[var(--wb-hairline)] bg-[var(--wb-panel)] text-[var(--wb-muted)] transition-colors hover:border-[var(--wb-accent)] hover:text-[var(--wb-ink)]"
                    >
                      <ChevronLeft className="size-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextScreen}
                      aria-label="다음 화면"
                      className="inline-flex size-7 cursor-pointer items-center justify-center rounded border border-[var(--wb-hairline)] bg-[var(--wb-panel)] text-[var(--wb-muted)] transition-colors hover:border-[var(--wb-accent)] hover:text-[var(--wb-ink)]"
                    >
                      <ChevronRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              <div className="overflow-hidden rounded-md border border-[var(--wb-hairline)] bg-[var(--wb-elevated)] shadow-xs">
                <ProjectScreenPreview
                  screenId={activeScreen.id}
                  title={activeScreen.title}
                  imageSrc={activeScreen.imageSrc}
                  imageFit={activeScreen.imageFit}
                  sizes="(max-width: 1024px) 100vw, 660px"
                />
              </div>

              <div className="space-y-1">
                <div className="text-sm font-semibold text-[var(--wb-ink)]">
                  {activeScreen.title}
                </div>
                <p className="text-xs leading-relaxed text-[var(--wb-muted)]">
                  {activeScreen.caption}
                </p>
              </div>

              <div
                className={
                  sourceMeta.isSample
                    ? "flex items-start gap-1.5 text-xs leading-snug text-[var(--wb-warn)]"
                    : "flex items-start gap-1.5 text-xs leading-snug text-[var(--wb-muted)]"
                }
              >
                <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                <span>{sourceMeta.description}</span>
              </div>
            </div>

            {screenCount > 1 && (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {project.screens.map((screen, index) => {
                  const isSelected = index === activeScreenIndex;
                  const thumbMeta = getScreenSourceMeta(screen.sourceKind);
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => setActiveScreenIndex(index)}
                      aria-pressed={isSelected}
                      className={
                        isSelected
                          ? "cursor-pointer overflow-hidden rounded-md border border-[var(--wb-accent)] bg-[var(--wb-panel)] text-left ring-1 ring-[var(--wb-accent)]/35 transition-colors"
                          : "cursor-pointer overflow-hidden rounded-md border border-[var(--wb-hairline)] bg-[var(--wb-panel)] text-left opacity-80 transition-all hover:border-[var(--wb-muted)] hover:opacity-100"
                      }
                    >
                      <div className="relative border-b border-[var(--wb-hairline)] bg-[var(--wb-elevated)]">
                        {hasMixedSources && thumbMeta.shortTag && (
                          <span className="absolute top-1.5 right-1.5 z-10 rounded-sm border border-white/15 bg-black/78 px-1.5 py-0.5 font-mono text-xs font-semibold tracking-tight text-white">
                            {thumbMeta.shortTag}
                          </span>
                        )}
                        <ProjectScreenPreview
                          screenId={screen.id}
                          title={screen.title}
                          imageSrc={screen.imageSrc}
                          imageFit={screen.imageFit}
                          sizes="(max-width: 640px) 45vw, 200px"
                        />
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[var(--wb-ink)]">
                        <span className="shrink-0 font-mono text-[var(--wb-muted)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate">{screen.title}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <aside className="flex flex-col border-t border-[var(--wb-hairline)] bg-[var(--wb-panel)] lg:min-h-0 lg:border-t-0 lg:border-l">
            <div className="flex-1 space-y-4 p-5 sm:p-6 lg:overflow-y-auto">
              <p className="text-sm leading-relaxed text-[var(--wb-ink)]/90">
                {project.summary}
              </p>

              <div className="grid grid-cols-2 divide-x divide-[var(--wb-hairline)] border-y border-[var(--wb-hairline)]">
                {project.highlights.map((highlight, idx) => (
                  <div
                    key={highlight}
                    className={idx === 0 ? "py-3 pr-4" : "py-3 pl-4"}
                  >
                    <div className="flex items-center gap-1.5 text-xs text-[var(--wb-muted)]">
                      <span
                        className="size-1.5 shrink-0 rounded-full bg-[var(--wb-pass)]"
                        aria-hidden="true"
                      />
                      <span>핵심 성과 {String(idx + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="mt-1 font-mono text-sm font-bold tracking-tight text-[var(--wb-ink)] sm:text-base">
                      {highlight}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <EditorialSummaryBlock
                  tone="problem"
                  items={problemItems}
                  className="border-t border-[var(--wb-hairline)] pt-4 first:border-t-0 first:pt-0"
                />
                <EditorialSummaryBlock
                  tone="solution"
                  items={solutionItems}
                  className="border-t border-[var(--wb-hairline)] pt-4 first:border-t-0 first:pt-0"
                />
                <EditorialSummaryBlock
                  tone="result"
                  items={resultItems}
                  className="border-t border-[var(--wb-hairline)] pt-4 first:border-t-0 first:pt-0"
                />
              </div>

              <div className="space-y-2 border-t border-[var(--wb-hairline)] pt-4">
                <div className="font-mono text-xs font-semibold text-[var(--wb-muted)]">
                  기술 스택
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {stackItems.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {hasActions && (
              <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-[var(--wb-hairline)] bg-[var(--wb-panel)] px-5 py-3.5 sm:px-6">
                {project.liveDemoAnchor && (
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleGoToLiveDemo}
                  >
                    상단 라이브 데모에서 직접 조작 →
                  </Button>
                )}
                {project.serviceUrl && (
                  <Button asChild size="sm" variant="outline">
                    <a
                      href={project.serviceUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>공식 서비스 보기</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                )}
                {project.githubUrl && (
                  <Button asChild size="sm" variant="outline">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>GitHub 저장소</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
