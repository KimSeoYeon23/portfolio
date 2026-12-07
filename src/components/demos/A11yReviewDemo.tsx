"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { CheckCircle2, Lock, Play, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  CaseStudyPanel,
  ProjectStageHeader,
  type ProjectStageView,
} from "@/components/workbench/CaseStudyPanel";
import { CASE_STUDIES } from "@/lib/mock-data";
import {
  INITIAL_PIPELINE_STEPS,
  useReviewStore,
  type DecisionVerdict,
} from "@/stores/review-store";
import { useWorkbenchStore } from "@/stores/workbench-store";

const VERDICT_LABELS: Record<DecisionVerdict, string> = {
  approve: "승인",
  request_changes: "수정 요청",
  reject: "반려",
};

export function A11yReviewDemo() {
  const setActiveDemo = useWorkbenchStore((state) => state.setActiveDemo);
  const updateA11yTelemetry = useWorkbenchStore(
    (state) => state.updateA11yTelemetry
  );

  const viewMode = useReviewStore((state) => state.viewMode);
  const selectedId = useReviewStore((state) => state.selectedId);
  const pipelineSteps = useReviewStore((state) => state.pipelineSteps);
  const isPipelineRunning = useReviewStore((state) => state.isPipelineRunning);
  const items = useReviewStore((state) => state.items);
  const reReviewCount = useReviewStore((state) => state.reReviewCount);
  const setViewMode = useReviewStore((state) => state.setViewMode);
  const selectItem = useReviewStore((state) => state.selectItem);
  const submitDecision = useReviewStore((state) => state.submitDecision);
  const reRunAiWithHumanHistory = useReviewStore(
    (state) => state.reRunAiWithHumanHistory
  );
  const setPipelineState = useReviewStore((state) => state.setPipelineState);

  const [stageView, setStageView] = useState<ProjectStageView>("demo");
  const [verdict, setVerdict] = useState<DecisionVerdict>("request_changes");
  const [note, setNote] = useState<string>(
    "인접 배지와 겹치는 여백 8px 확보 후 24×24px 이상 노출 영역 보장 필요"
  );
  const [isHashing, setIsHashing] = useState<boolean>(false);

  const sortedItems = React.useMemo(() => {
    const copy = [...items];
    if (viewMode === "element") {
      return copy.sort((a, b) => a.elementOrder - b.elementOrder);
    }
    return copy.sort((a, b) => a.ruleId.localeCompare(b.ruleId));
  }, [items, viewMode]);

  const selectedItem =
    items.find((item) => item.id === selectedId) ?? items[0];
  const lockedCount = items.filter((item) => item.decision !== null).length;
  const completedSteps = pipelineSteps.filter(
    (step) => step.status === "done"
  ).length;

  useEffect(() => {
    updateA11yTelemetry({
      completedSteps,
      totalSteps: pipelineSteps.length,
      lockedCount,
      totalItems: items.length,
      reReviewCount,
    });
  }, [
    completedSteps,
    items.length,
    lockedCount,
    pipelineSteps.length,
    reReviewCount,
    updateA11yTelemetry,
  ]);

  async function handleRunPipeline() {
    if (isPipelineRunning) return;
    setActiveDemo("a11y");

    const base = INITIAL_PIPELINE_STEPS.map((step) => ({
      ...step,
      status: "pending" as const,
      durationMs: 0,
    }));
    setPipelineState(base, true);

    for (let idx = 0; idx < INITIAL_PIPELINE_STEPS.length; idx += 1) {
      const running = base.map((s, sIdx) => ({
        ...s,
        status:
          sIdx < idx
            ? ("done" as const)
            : sIdx === idx
              ? ("running" as const)
              : ("pending" as const),
        durationMs: sIdx < idx ? INITIAL_PIPELINE_STEPS[sIdx].durationMs : 0,
      }));
      setPipelineState(running, true);
      await new Promise((resolve) => window.setTimeout(resolve, 260));
    }

    setPipelineState(INITIAL_PIPELINE_STEPS, false);
  }

  async function handleLockDecision() {
    if (!selectedItem || isHashing) return;
    setIsHashing(true);
    setActiveDemo("a11y");
    try {
      await submitDecision(selectedItem.id, verdict, note);
    } finally {
      setIsHashing(false);
    }
  }

  return (
    <div id="demo-a11y" className="space-y-5">
      <ProjectStageHeader
        title="Axium · AI 웹 접근성 검수 및 최종 검토"
        impact={
          <>
            <span className="font-mono">5</span>단계 파이프라인 추적 · 요소 순서별 검수 ·{" "}
            <span className="font-mono">SHA-256</span> 판정 잠금 · 이력 반영 AI 재검수
          </>
        }
        view={stageView}
        onChangeView={setStageView}
      />

      {stageView === "case" ? (
        <CaseStudyPanel item={CASE_STUDIES.a11y} />
      ) : (
        <div className="space-y-5">
          {/* 1-line Pipeline Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[var(--wb-hairline)] py-3 text-xs">
            <div className="flex flex-wrap items-center gap-2.5">
              {pipelineSteps.map((step, idx) => {
                const textCls =
                  step.status === "running"
                    ? "font-semibold text-[var(--wb-accent)]"
                    : step.status === "done"
                      ? "text-[var(--wb-ink)]"
                      : "text-[var(--wb-muted)]";
                return (
                  <React.Fragment key={step.id}>
                    <span className={textCls}>
                      {idx + 1}. {step.label}{" "}
                      <span className="font-mono text-[11px] text-[var(--wb-muted)]">
                        {step.status === "done"
                          ? `${step.durationMs}ms`
                          : step.status === "running"
                            ? "진행"
                            : "대기"}
                      </span>
                    </span>
                    {idx < pipelineSteps.length - 1 && (
                      <span className="text-[var(--wb-muted)]/45" aria-hidden="true">
                        →
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isPipelineRunning}
                onClick={handleRunPipeline}
                className="h-7 px-2.5 text-xs"
              >
                <Play className="size-3" aria-hidden="true" />
                <span>
                  {isPipelineRunning
                    ? `실행 중 (${completedSteps}/${pipelineSteps.length})`
                    : "단계 재실행"}
                </span>
              </Button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setViewMode("element")}
                  className={
                    viewMode === "element"
                      ? "cursor-pointer border-b-2 border-[var(--wb-accent)] pb-0.5 font-semibold text-[var(--wb-ink)]"
                      : "cursor-pointer border-b-2 border-transparent pb-0.5 text-[var(--wb-muted)] hover:text-[var(--wb-ink)]"
                  }
                >
                  요소 순서별
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("rule")}
                  className={
                    viewMode === "rule"
                      ? "cursor-pointer border-b-2 border-[var(--wb-accent)] pb-0.5 font-semibold text-[var(--wb-ink)]"
                      : "cursor-pointer border-b-2 border-transparent pb-0.5 text-[var(--wb-muted)] hover:text-[var(--wb-ink)]"
                  }
                >
                  규칙별
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-[var(--wb-muted)]">
                <span>
                  {viewMode === "element"
                    ? "DOM 요소 순서 정렬 (1차 QA 기본 보기)"
                    : "WCAG 규칙 ID 기준 정렬"}
                </span>
                <span className="font-mono">
                  판정 완료 {lockedCount}/{items.length}
                </span>
              </div>

              <div className="border-t border-[var(--wb-hairline)]">
                {sortedItems.map((item) => {
                  const isSelected = item.id === selectedItem?.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectItem(item.id)}
                      className={
                        isSelected
                          ? "w-full cursor-pointer border-b border-[var(--wb-hairline)] border-l-2 border-l-[var(--wb-accent)] bg-[var(--wb-panel)] px-3 py-3 text-left transition-colors"
                          : "w-full cursor-pointer border-b border-[var(--wb-hairline)] border-l-2 border-l-transparent px-3 py-3 text-left transition-colors hover:bg-[var(--wb-panel)]/50"
                      }
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="font-mono text-[11px] text-[var(--wb-muted)]">
                          {item.tagLabel}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <Badge
                            variant={item.severity === "fail" ? "fail" : "warn"}
                          >
                            {item.ruleId}
                          </Badge>
                          {item.decision && (
                            <Badge variant="pass">
                              <Lock className="size-2.5" aria-hidden="true" />
                              {VERDICT_LABELS[item.decision.verdict]}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <p className="mt-1.5 text-sm font-medium leading-snug text-[var(--wb-ink)]">
                        {item.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedItem && (
              <div className="flex flex-col justify-between gap-4 border-t border-[var(--wb-hairline)] pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[var(--wb-ink)]">
                      {selectedItem.wcag}
                    </span>
                    <span className="font-mono text-[var(--wb-muted)]">
                      {selectedItem.selector}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--wb-muted)]">
                    <strong className="font-semibold text-[var(--wb-ink)]">
                      규칙 근거:{" "}
                    </strong>
                    {selectedItem.evidenceSummary}
                  </p>

                  <div className="border-l-2 border-[var(--wb-accent)] bg-[var(--wb-panel)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--wb-ink)]/90">
                    <div className="mb-1 text-xs font-semibold text-[var(--wb-accent)]">
                      AI 2차 검토 (원본 규칙과 참조 분리)
                    </div>
                    <p>{selectedItem.aiNote}</p>
                    {selectedItem.injectedHumanContext && (
                      <p className="mt-2 border-t border-[var(--wb-hairline)] pt-2 text-xs font-medium text-[var(--wb-pass)]">
                        {selectedItem.injectedHumanContext}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-3 border-t border-[var(--wb-hairline)] pt-4">
                  <div className="flex flex-wrap gap-2">
                    {(["approve", "request_changes", "reject"] as DecisionVerdict[]).map(
                      (choice) => (
                        <Button
                          key={choice}
                          type="button"
                          size="sm"
                          variant={verdict === choice ? "default" : "outline"}
                          onClick={() => setVerdict(choice)}
                          className="h-7 px-3 text-xs"
                        >
                          {VERDICT_LABELS[choice]}
                        </Button>
                      )
                    )}
                  </div>

                  <Textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="검수 판단 사유를 입력하세요..."
                    aria-label="검수 판단 사유"
                    className="min-h-16 bg-[var(--wb-panel)] text-sm"
                  />

                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      disabled={isHashing}
                      onClick={handleLockDecision}
                      className="h-8 flex-1 text-xs"
                    >
                      <Lock className="size-3.5" aria-hidden="true" />
                      <span>{isHashing ? "저장 중..." : "최종 판정 저장"}</span>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={lockedCount === 0}
                      onClick={reRunAiWithHumanHistory}
                      className="h-8 text-xs"
                    >
                      <RefreshCw className="size-3.5" aria-hidden="true" />
                      <span>이력 반영 AI 재검수</span>
                    </Button>
                  </div>

                  {selectedItem.decision ? (
                    <div className="border-t border-[var(--wb-hairline)] pt-2.5 text-xs text-[var(--wb-pass)]">
                      <div className="flex items-center gap-1.5 font-semibold">
                        <CheckCircle2 className="size-3.5" aria-hidden="true" />
                        <span>
                          판정 저장됨 ({VERDICT_LABELS[selectedItem.decision.verdict]})
                        </span>
                      </div>
                      <div className="mt-1 break-all font-mono text-[11px] text-[var(--wb-muted)]">
                        무결성 해시(SHA-256): {selectedItem.decision.sha256}
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-[var(--wb-muted)]">
                      최종 판정을 저장한 뒤 &quot;이력 반영 AI 재검수&quot;를 누르면 다음 AI 문맥에 주입됩니다.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
