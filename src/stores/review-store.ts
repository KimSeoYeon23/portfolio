import { create } from "zustand";
import { canonicalizeJson, sha256Hex } from "@/lib/hash";

export type ReviewViewMode = "element" | "rule";
export type DecisionVerdict = "approve" | "request_changes" | "reject";
export type PipelineStatus = "pending" | "running" | "done";

export type PipelineStep = {
  id: string;
  label: string;
  detail: string;
  status: PipelineStatus;
  durationMs: number;
};

export type ReviewDecision = {
  verdict: DecisionVerdict;
  note: string;
  sha256: string;
  canonicalPayload: string;
  lockedAt: string;
};

export type A11yReviewItem = {
  id: string;
  elementOrder: number;
  selector: string;
  tagLabel: string;
  ruleId: string;
  wcag: string;
  severity: "fail" | "warn";
  title: string;
  evidenceSummary: string;
  aiNote: string;
  injectedHumanContext: string | null;
  decision: ReviewDecision | null;
};

export const INITIAL_PIPELINE_STEPS: PipelineStep[] = [
  { id: "collect", label: "수집", detail: "DOM · 원본 이미지", status: "done", durationMs: 410 },
  { id: "ocr", label: "OCR", detail: "텍스트 · 주변색 추출", status: "done", durationMs: 680 },
  { id: "rules", label: "규칙 엔진", detail: "WCAG 정적 판정", status: "done", durationMs: 190 },
  { id: "ai", label: "AI 2차 검토", detail: "문맥 · 대체텍스트", status: "done", durationMs: 1120 },
  { id: "done", label: "검수 대기", detail: "사람 최종 결정", status: "done", durationMs: 45 },
];

export const INITIAL_REVIEW_ITEMS: A11yReviewItem[] = [
  {
    id: "a11y-101",
    elementOrder: 1,
    selector: "header > .promo-close-btn",
    tagLabel: "<button.promo-close-btn> · #12",
    ruleId: "TARGET-SIZE-24",
    wcag: "WCAG 2.5.8",
    severity: "fail",
    title: "조작 대상이 인접 배너에 가려 노출 영역 18×24px로 축소",
    evidenceSummary:
      "렌더 Box 28×28px이나 상단 배지(.badge-new)와 10px 겹쳐 실제 클릭 가능 노출 영역이 24×24px 미만입니다.",
    aiNote:
      "AI 2차 검토: 물리적 버튼 크기는 28px이지만 z-index 겹침으로 유효 타겟이 축소되어 실패 판정 유지 권장.",
    injectedHumanContext: null,
    decision: null,
  },
  {
    id: "a11y-102",
    elementOrder: 2,
    selector: "main > .hero-banner > img.product-shot",
    tagLabel: "<img.product-shot> · #27",
    ruleId: "IMG-ALT-MATCH",
    wcag: "WCAG 1.1.1",
    severity: "warn",
    title: "제품 이미지 텍스트와 alt 문구 의미 불일치 의심",
    evidenceSummary:
      "OCR 추출 문구: 'NovaPad Air 13 사전예약 15% 할인' / 현재 alt: '배너 이미지 01'",
    aiNote:
      "AI 2차 검토: 원본 이미지 내 핵심 프로모션 텍스트가 alt에 누락되어 구체적 대체 텍스트 보완 필요.",
    injectedHumanContext: null,
    decision: null,
  },
  {
    id: "a11y-103",
    elementOrder: 3,
    selector: "section.pricing > .plan-badge",
    tagLabel: "<span.plan-badge> · #41",
    ruleId: "CONTRAST-SAMPLE",
    wcag: "WCAG 1.4.3",
    severity: "warn",
    title: "그라데이션 배경 위 텍스트 명도 대비 미확인 (근거 부족 보류)",
    evidenceSummary:
      "상속 배경색이 투명·그라데이션 혼합으로 확정 불가 → 누락 대신 미확인 사유와 주변 색 샘플만 기록.",
    aiNote:
      "AI 2차 검토: 자동 수치 확정 불가 항목. 검수자가 실측 대비율 확인 후 승인 또는 수정 요청 필요.",
    injectedHumanContext: null,
    decision: null,
  },
  {
    id: "a11y-104",
    elementOrder: 4,
    selector: "footer > nav > a.more-link",
    tagLabel: "<a.more-link> · #64",
    ruleId: "DUP-LINK-NAME",
    wcag: "WCAG 2.4.4",
    severity: "fail",
    title: "서로 다른 목적지 URL에 동일한 링크 이름('자세히 보기') 사용",
    evidenceSummary:
      "화면 노출 텍스트와 접근 가능한 이름이 동일하게 '자세히 보기'로 계산되어 목적지 구분이 어렵습니다.",
    aiNote:
      "AI 2차 검토: 인접 카드 제목과 결합해 aria-label 보완을 권장합니다.",
    injectedHumanContext: null,
    decision: null,
  },
];

export type ReviewStoreState = {
  viewMode: ReviewViewMode;
  selectedId: string;
  pipelineSteps: PipelineStep[];
  isPipelineRunning: boolean;
  items: A11yReviewItem[];
  reReviewCount: number;
  setViewMode: (mode: ReviewViewMode) => void;
  selectItem: (id: string) => void;
  submitDecision: (
    itemId: string,
    verdict: DecisionVerdict,
    note: string
  ) => Promise<void>;
  reRunAiWithHumanHistory: () => void;
  setPipelineState: (steps: PipelineStep[], isRunning: boolean) => void;
  resetDemo: () => void;
};

export const useReviewStore = create<ReviewStoreState>((set, get) => ({
  viewMode: "element",
  selectedId: INITIAL_REVIEW_ITEMS[0].id,
  pipelineSteps: INITIAL_PIPELINE_STEPS,
  isPipelineRunning: false,
  items: INITIAL_REVIEW_ITEMS,
  reReviewCount: 0,

  setViewMode: (viewMode) => set({ viewMode }),
  selectItem: (selectedId) => set({ selectedId }),

  submitDecision: async (itemId, verdict, note) => {
    const target = get().items.find((item) => item.id === itemId);
    if (!target) return;

    const trimmedNote = note.trim() || "검수 기준 확인 완료";
    const lockedAt = new Date().toISOString();
    const payload = {
      itemId: target.id,
      ruleId: target.ruleId,
      selector: target.selector,
      verdict,
      note: trimmedNote,
    };
    const canonicalPayload = canonicalizeJson(payload);
    const sha256 = await sha256Hex(canonicalPayload);

    set((state) => ({
      items: state.items.map((item) =>
        item.id === itemId
          ? {
              ...item,
              decision: {
                verdict,
                note: trimmedNote,
                sha256,
                canonicalPayload,
                lockedAt,
              },
            }
          : item
      ),
    }));
  },

  reRunAiWithHumanHistory: () => {
    const lockedItems = get().items.filter((item) => item.decision !== null);
    if (lockedItems.length === 0) return;

    const latestLocked = lockedItems[lockedItems.length - 1];
    const verdictLabel =
      latestLocked.decision?.verdict === "approve"
        ? "승인"
        : latestLocked.decision?.verdict === "request_changes"
          ? "수정 요청"
          : "반려";

    set((state) => ({
      reReviewCount: state.reReviewCount + 1,
      items: state.items.map((item) => {
        if (item.decision) {
          return {
            ...item,
            injectedHumanContext: `이력 반영(#${state.reReviewCount + 1}): [${item.ruleId}] 기존 사람 판정 '${item.decision.verdict}' (해시 ${item.decision.sha256.slice(0, 10)}...)을 기준 문맥으로 유지합니다.`,
          };
        }
        return {
          ...item,
          injectedHumanContext: `이력 반영(#${state.reReviewCount + 1}): 선행 검수자 '${verdictLabel}' 사유("${latestLocked.decision?.note}")를 동일 페이지 문맥으로 참조해 판단 일관성을 보정했습니다.`,
        };
      }),
    }));
  },

  setPipelineState: (pipelineSteps, isPipelineRunning) =>
    set({ pipelineSteps, isPipelineRunning }),

  resetDemo: () =>
    set({
      viewMode: "element",
      selectedId: INITIAL_REVIEW_ITEMS[0].id,
      pipelineSteps: INITIAL_PIPELINE_STEPS,
      isPipelineRunning: false,
      items: INITIAL_REVIEW_ITEMS,
      reReviewCount: 0,
    }),
}));
