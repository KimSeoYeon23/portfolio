"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Check, Play, RotateCcw, Save } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  CaseStudyPanel,
  ProjectStageHeader,
  type ProjectStageView,
} from "@/components/workbench/CaseStudyPanel";
import { computeDirtyPages, type DocumentPage } from "@/lib/dirty-tracker";
import { buildEmailPreview, type EmailImageMode } from "@/lib/email-pipeline";
import {
  BUNDLE_METRICS,
  CASE_STUDIES,
  INITIAL_KNITLOG_PAGES,
} from "@/lib/mock-data";
import { useWorkbenchStore } from "@/stores/workbench-store";

type VocStage = "received" | "drafting" | "sent";
type NitlogSubMode = "email" | "pdf";

const VOC_STAGES: Array<{ id: VocStage; label: string; hint: string }> = [
  { id: "received", label: "1. 수신", hint: "고객 문의 자동 분류 · 담당자 배정" },
  { id: "drafting", label: "2. 답변 작성", hint: "AI 초안 + 이미지 파이프라인 변환" },
  { id: "sent", label: "3. 발송 완료", hint: "20MB FormData + 상태 자동 전환" },
];

export function StatePerfDemo() {
  const setActiveDemo = useWorkbenchStore((state) => state.setActiveDemo);
  const updateStatePerfTelemetry = useWorkbenchStore(
    (state) => state.updateStatePerfTelemetry
  );

  const [stageView, setStageView] = useState<ProjectStageView>("demo");
  const [subMode, setSubMode] = useState<NitlogSubMode>("email");
  const [vocStage, setVocStage] = useState<VocStage>("drafting");
  const [emailMode, setEmailMode] = useState<EmailImageMode>("s3_cid");
  const [emailImageCount, setEmailImageCount] = useState<number>(2);

  const [naiveTouched, setNaiveTouched] = useState<boolean>(false);
  const [reproStep, setReproStep] = useState<"idle" | "editing" | "reverted">(
    "idle"
  );
  const [savedPages, setSavedPages] = useState<DocumentPage[]>(
    INITIAL_KNITLOG_PAGES
  );
  const [draftPages, setDraftPages] = useState<DocumentPage[]>(
    INITIAL_KNITLOG_PAGES
  );
  const [selectedPageId, setSelectedPageId] = useState<string>(
    INITIAL_KNITLOG_PAGES[0].id
  );
  const [beforeFeedback, setBeforeFeedback] = useState<string | null>(null);
  const [afterFeedback, setAfterFeedback] = useState<string | null>(null);
  const reproTimerRef = useRef<number | null>(null);

  const emailPreview = React.useMemo(
    () => buildEmailPreview(emailMode, emailImageCount),
    [emailMode, emailImageCount]
  );

  const dirtyReport = React.useMemo(
    () => computeDirtyPages(savedPages, draftPages),
    [savedPages, draftPages]
  );

  const activePage =
    draftPages.find((page) => page.id === selectedPageId) ?? draftPages[0];
  const activePageMeta =
    dirtyReport.pages.find((p) => p.id === activePage?.id) ??
    dirtyReport.pages[0];

  const isSaveBugReproduced = naiveTouched && dirtyReport.dirtyCount === 0;

  useEffect(() => {
    updateStatePerfTelemetry({
      dirtyCount: dirtyReport.dirtyCount,
      totalPages: draftPages.length,
    });
  }, [dirtyReport.dirtyCount, draftPages.length, updateStatePerfTelemetry]);

  useEffect(() => {
    return () => {
      if (reproTimerRef.current !== null) {
        window.clearTimeout(reproTimerRef.current);
      }
    };
  }, []);

  function clearReproTimer() {
    if (reproTimerRef.current !== null) {
      window.clearTimeout(reproTimerRef.current);
      reproTimerRef.current = null;
    }
  }

  function handleUpdatePageContent(content: string) {
    clearReproTimer();
    setActiveDemo("state-perf");
    setBeforeFeedback(null);
    setAfterFeedback(null);
    setReproStep("idle");
    setNaiveTouched(true);
    setDraftPages((prev) =>
      prev.map((page) =>
        page.id === selectedPageId ? { ...page, content } : page
      )
    );
  }

  function handleReproduceBug() {
    clearReproTimer();
    setActiveDemo("state-perf");
    setBeforeFeedback(null);
    setAfterFeedback(null);

    const targetId = activePage?.id ?? INITIAL_KNITLOG_PAGES[0].id;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setDraftPages(savedPages.map((page) => ({ ...page })));
      setNaiveTouched(true);
      setReproStep("reverted");
      return;
    }

    setDraftPages(
      savedPages.map((page) =>
        page.id === targetId
          ? { ...page, content: `${page.content} (임시 수정)` }
          : { ...page }
      )
    );
    setNaiveTouched(true);
    setReproStep("editing");

    reproTimerRef.current = window.setTimeout(() => {
      setDraftPages(savedPages.map((page) => ({ ...page })));
      setReproStep("reverted");
      reproTimerRef.current = null;
    }, 450);
  }

  function handleModifyCurrentPage() {
    clearReproTimer();
    setActiveDemo("state-perf");
    setBeforeFeedback(null);
    setAfterFeedback(null);
    setReproStep("idle");
    setNaiveTouched(true);
    setDraftPages((prev) =>
      prev.map((page) =>
        page.id === selectedPageId
          ? {
              ...page,
              content: page.content.endsWith(" (수정)")
                ? page.content
                : `${page.content} (수정)`,
            }
          : page
      )
    );
  }

  function handleRevertPage() {
    clearReproTimer();
    const original = savedPages.find((page) => page.id === selectedPageId);
    if (!original) return;
    setBeforeFeedback(null);
    setAfterFeedback(null);
    setReproStep("idle");
    setDraftPages((prev) =>
      prev.map((page) =>
        page.id === selectedPageId ? { ...original } : page
      )
    );
  }

  function handleResetPdfDemo() {
    clearReproTimer();
    setSavedPages(INITIAL_KNITLOG_PAGES);
    setDraftPages(INITIAL_KNITLOG_PAGES);
    setNaiveTouched(false);
    setReproStep("idle");
    setBeforeFeedback(null);
    setAfterFeedback(null);
  }

  function handleBeforeSave() {
    if (!naiveTouched) return;
    setAfterFeedback(null);
    setBeforeFeedback(
      dirtyReport.dirtyCount === 0
        ? "Before 버그: 변경 0건인데 불필요한 저장 요청이 실행됨"
        : "전체 페이지 구분 없이 저장 요청 실행됨"
    );
  }

  function handleAfterSave() {
    if (!dirtyReport.canSave) return;
    clearReproTimer();
    const savedCount = dirtyReport.dirtyCount;
    setSavedPages(draftPages);
    setNaiveTouched(false);
    setReproStep("idle");
    setBeforeFeedback(null);
    setAfterFeedback(
      `${savedCount}개 변경 페이지만 정확히 저장 완료 (Dirty 0건)`
    );
  }

  const currentStageMeta =
    VOC_STAGES.find((stage) => stage.id === vocStage) ?? VOC_STAGES[1];

  return (
    <div id="demo-state-perf" className="space-y-5">
      <ProjectStageHeader
        title="니트로그 · 이메일 CID 변환 & PDF 저장 상태 추적"
        impact={
          <>
            초기 번들 <span className="font-mono">632→264</span>KB (
            <span className="font-mono">-58.2%</span>) · 빌드{" "}
            <span className="font-mono">86.5→28.6</span>초 (
            <span className="font-mono">-67%</span>) · 초기화{" "}
            <span className="font-mono">-61%</span>
          </>
        }
        view={stageView}
        onChangeView={setStageView}
      />

      {stageView === "case" ? (
        <CaseStudyPanel item={CASE_STUDIES.statePerf} />
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--wb-hairline)] pb-3">
            <div className="flex items-center gap-5 text-xs">
              <button
                type="button"
                onClick={() => setSubMode("email")}
                className={
                  subMode === "email"
                    ? "cursor-pointer border-b-2 border-[var(--wb-accent)] pb-1 font-semibold text-[var(--wb-ink)]"
                    : "cursor-pointer border-b-2 border-transparent pb-1 text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)]"
                }
              >
                이메일 CID 변환
              </button>
              <button
                type="button"
                onClick={() => setSubMode("pdf")}
                className={
                  subMode === "pdf"
                    ? "cursor-pointer border-b-2 border-[var(--wb-accent)] pb-1 font-semibold text-[var(--wb-ink)]"
                    : "cursor-pointer border-b-2 border-transparent pb-1 text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)]"
                }
              >
                PDF 저장 버그
              </button>
            </div>

            {subMode === "email" ? (
              <div className="flex items-center gap-2">
                <Switch
                  id="email-cid-switch"
                  checked={emailMode === "s3_cid"}
                  onCheckedChange={(checked) =>
                    setEmailMode(checked ? "s3_cid" : "base64")
                  }
                  aria-label="이메일 이미지 파이프라인 전환"
                />
                <label
                  htmlFor="email-cid-switch"
                  className="cursor-pointer whitespace-nowrap text-xs font-medium text-[var(--wb-ink)]"
                >
                  {emailMode === "s3_cid"
                    ? "After · S3 + CID"
                    : "Before · Base64"}
                </label>
              </div>
            ) : (
              <span className="font-mono text-xs text-[var(--wb-muted)]">
                {reproStep === "editing"
                  ? `P${activePage?.pageNumber ?? 1} 임시 수정 중...`
                  : isSaveBugReproduced
                    ? "원복 완료 · Before 버그 상태"
                    : `Dirty ${dirtyReport.dirtyCount}/${draftPages.length}`}
              </span>
            )}
          </div>

          {subMode === "email" ? (
            <div className="space-y-5">
              <p className="text-xs leading-relaxed text-[var(--wb-muted)]">
                Base64 이미지를 본문에 그대로 넣으면 토큰 과소비와 메일 엑박이 발생합니다.
                토글과 첨부 장수를 바꿔 생성 HTML과 페이로드 크기를 비교해 보세요.
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {VOC_STAGES.map((stage) => (
                    <Button
                      key={stage.id}
                      type="button"
                      size="sm"
                      variant={vocStage === stage.id ? "default" : "outline"}
                      onClick={() => setVocStage(stage.id)}
                      className="h-7 px-2.5 text-xs"
                    >
                      {stage.label}
                    </Button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-[var(--wb-muted)]">
                    첨부 이미지:
                  </span>
                  {[1, 2, 3].map((cnt) => (
                    <Button
                      key={cnt}
                      type="button"
                      size="sm"
                      variant={emailImageCount === cnt ? "default" : "outline"}
                      onClick={() => setEmailImageCount(cnt)}
                      className="h-7 px-2.5 font-mono text-xs"
                    >
                      {cnt}장
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-[1.3fr_0.7fr]">
                <pre className="min-w-0 overflow-x-auto rounded border border-[var(--wb-hairline)] bg-[var(--wb-elevated)] p-4 font-mono text-[11.5px] leading-relaxed text-[var(--wb-ink)]">
                  {emailPreview.htmlSnippet}
                </pre>

                <div className="flex flex-col justify-between gap-4 border-t border-[var(--wb-hairline)] pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                  <div className="space-y-3">
                    <div>
                      <div className="text-[11px] text-[var(--wb-muted)]">
                        현재 단계
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-[var(--wb-ink)]">
                        {currentStageMeta.hint}
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] text-[var(--wb-muted)]">
                        본문 HTML 페이로드
                      </div>
                      <div
                        className={
                          emailMode === "s3_cid"
                            ? "mt-0.5 font-mono text-xl font-bold text-[var(--wb-pass)]"
                            : "mt-0.5 font-mono text-xl font-bold text-[var(--wb-fail)]"
                        }
                      >
                        {emailPreview.payloadLabel}
                      </div>
                    </div>
                  </div>

                  <Badge
                    variant={emailMode === "s3_cid" ? "pass" : "fail"}
                    className="w-fit whitespace-normal text-left leading-snug"
                  >
                    {emailPreview.statusLabel}
                  </Badge>
                </div>
              </div>

              <div className="grid gap-4 border-t border-[var(--wb-hairline)] pt-4 sm:grid-cols-4">
                {BUNDLE_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--wb-muted)]">
                      <span>{metric.label}</span>
                      <span className="font-mono font-semibold text-[var(--wb-accent)]">
                        {metric.delta}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-xs text-[var(--wb-muted)]">
                      {metric.before} →{" "}
                      <strong className="text-sm text-[var(--wb-ink)]">
                        {metric.after}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[var(--wb-muted)]">
                아래 본문을 한 글자 고쳤다가 지우거나{" "}
                <strong className="text-[var(--wb-ink)]">
                  &quot;버그 재현: 수정 후 원복&quot;
                </strong>
                을 눌러 보세요.{" "}
                <strong className="text-[var(--wb-ink)]">Before(단순 플래그)</strong>
                와{" "}
                <strong className="text-[var(--wb-ink)]">After(원본 비교)</strong>
                의 저장 버튼 차이를 바로 비교할 수 있습니다.
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[var(--wb-hairline)] py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleReproduceBug}
                    className="h-7 px-3 text-xs"
                  >
                    <Play className="size-3" aria-hidden="true" />
                    <span>버그 재현: 수정 후 원복</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleModifyCurrentPage}
                    className="h-7 px-2.5 text-xs"
                  >
                    현재 페이지 수정
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={!activePageMeta?.isDirty}
                    onClick={handleRevertPage}
                    className="h-7 px-2.5 text-xs"
                  >
                    <RotateCcw className="size-3" aria-hidden="true" />
                    <span>현재 페이지 원복</span>
                  </Button>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={
                    !naiveTouched &&
                    dirtyReport.dirtyCount === 0 &&
                    !beforeFeedback &&
                    !afterFeedback
                  }
                  onClick={handleResetPdfDemo}
                  className="h-7 px-2.5 text-xs"
                >
                  초기화
                </Button>
              </div>

              <div className="grid gap-5 md:grid-cols-[0.85fr_1.15fr]">
                <div className="border-t border-[var(--wb-hairline)]">
                  {dirtyReport.pages.map((meta) => {
                    const isSelected = meta.id === activePage?.id;
                    return (
                      <button
                        key={meta.id}
                        type="button"
                        onClick={() => setSelectedPageId(meta.id)}
                        className={
                          isSelected
                            ? "flex w-full cursor-pointer items-center justify-between border-b border-[var(--wb-hairline)] border-l-2 border-l-[var(--wb-accent)] bg-[var(--wb-panel)] px-3 py-2.5 text-left text-xs"
                            : "flex w-full cursor-pointer items-center justify-between border-b border-[var(--wb-hairline)] border-l-2 border-l-transparent px-3 py-2.5 text-left text-xs hover:bg-[var(--wb-panel)]/50"
                        }
                      >
                        <span className="font-medium text-[var(--wb-ink)]">
                          {meta.title}
                        </span>
                        <Badge variant={meta.isDirty ? "warn" : "outline"}>
                          {meta.isDirty
                            ? `Dirty (${meta.charDelta >= 0 ? `+${meta.charDelta}` : meta.charDelta}자)`
                            : "Clean"}
                        </Badge>
                      </button>
                    );
                  })}
                </div>

                {activePage && (
                  <div className="space-y-2.5 border-t border-[var(--wb-hairline)] pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                    <div className="flex items-center justify-between text-xs text-[var(--wb-muted)]">
                      <span className="font-medium text-[var(--wb-ink)]">
                        {activePage.title} 편집기
                      </span>
                      <span className="font-mono">
                        {activePage.content.length}자 ·{" "}
                        {activePageMeta?.isDirty ? "미저장 변경 있음" : "원본 일치"}
                      </span>
                    </div>
                    <Textarea
                      value={activePage.content}
                      onChange={(e) => handleUpdatePageContent(e.target.value)}
                      aria-label={`${activePage.title} 본문 편집`}
                      className="min-h-28 bg-[var(--wb-panel)] text-sm leading-relaxed"
                    />
                  </div>
                )}
              </div>

              <div className="grid gap-5 border-t border-[var(--wb-hairline)] pt-5 md:grid-cols-2">
                <div className="flex flex-col justify-between gap-3 rounded border border-[var(--wb-hairline)] bg-[var(--wb-panel)] p-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[var(--wb-ink)]">
                        Before · 단순 수정 플래그
                      </span>
                      <span className="font-mono text-[var(--wb-muted)]">
                        hasEdited = {String(naiveTouched)}
                      </span>
                    </div>

                    {isSaveBugReproduced ? (
                      <div className="flex items-start gap-2 border-l-2 border-[var(--wb-fail)] pl-2.5 text-xs leading-relaxed text-[var(--wb-fail)]">
                        <AlertTriangle
                          className="mt-0.5 size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          버그 재현됨: 모든 페이지가 원본과 같지만{" "}
                          <span className="font-mono">hasEdited = true</span>가
                          남아 저장 버튼이 꺼지지 않습니다.
                        </span>
                      </div>
                    ) : (
                      <p className="text-xs leading-relaxed text-[var(--wb-muted)]">
                        한 번이라도 입력이 발생하면 플래그가 true로 고정돼 원본으로 되돌려도 해제되지 않습니다.
                      </p>
                    )}

                    {beforeFeedback && (
                      <div className="text-xs font-medium text-[var(--wb-warn)]">
                        {beforeFeedback}
                      </div>
                    )}
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant={isSaveBugReproduced ? "destructive" : "outline"}
                    disabled={!naiveTouched}
                    onClick={handleBeforeSave}
                    className="h-8 w-full text-xs"
                  >
                    <Save className="size-3.5" aria-hidden="true" />
                    <span>변경 저장 (Before)</span>
                  </Button>
                </div>

                <div className="flex flex-col justify-between gap-3 rounded border border-[var(--wb-hairline)] bg-[var(--wb-panel)] p-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[var(--wb-ink)]">
                        After · 페이지별 원본 비교
                      </span>
                      <span className="font-mono text-[var(--wb-muted)]">
                        Dirty {dirtyReport.dirtyCount}/{draftPages.length}
                      </span>
                    </div>

                    {naiveTouched && dirtyReport.dirtyCount === 0 ? (
                      <div className="flex items-start gap-2 border-l-2 border-[var(--wb-pass)] pl-2.5 text-xs leading-relaxed text-[var(--wb-pass)]">
                        <Check
                          className="mt-0.5 size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          정상 동작: 원본과 일치해 저장 버튼을 즉시 비활성화했습니다.
                        </span>
                      </div>
                    ) : (
                      <p className="text-xs leading-relaxed text-[var(--wb-muted)]">
                        각 페이지의 현재 값과 저장된 스냅샷을 비교해 실제 변경된 페이지만 저장합니다.
                      </p>
                    )}

                    {afterFeedback && (
                      <div className="text-xs font-medium text-[var(--wb-pass)]">
                        {afterFeedback}
                      </div>
                    )}
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant="default"
                    disabled={!dirtyReport.canSave}
                    onClick={handleAfterSave}
                    className="h-8 w-full text-xs"
                  >
                    <Save className="size-3.5" aria-hidden="true" />
                    <span>
                      변경 저장 ({dirtyReport.dirtyCount}/{draftPages.length})
                    </span>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
