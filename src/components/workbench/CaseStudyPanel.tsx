import * as React from "react";
import { EditorialSummaryBlock } from "@/components/workbench/EditorialSummary";
import type { CaseStudyItem } from "@/lib/mock-data";
import { splitSummaryItems } from "@/lib/text-format";

export type ProjectStageView = "demo" | "case";

export function ProjectStageHeader({
  title,
  impact,
  view,
  onChangeView,
}: {
  title: string;
  impact: React.ReactNode;
  view?: ProjectStageView;
  onChangeView?: (next: ProjectStageView) => void;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-[var(--wb-ink)] sm:text-[22px]">
          {title}
        </h2>
        <div className="mt-1 text-xs font-semibold text-[var(--wb-accent)] sm:text-[13px]">
          {impact}
        </div>
      </div>

      {view && onChangeView && (
        <div
          className="flex items-center gap-4 text-xs"
          role="tablist"
          aria-label="보기 방식 전환"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === "demo"}
            onClick={() => onChangeView("demo")}
            className={
              view === "demo"
                ? "cursor-pointer border-b-2 border-[var(--wb-accent)] pb-1 font-semibold text-[var(--wb-ink)]"
                : "cursor-pointer border-b-2 border-transparent pb-1 text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)]"
            }
          >
            직접 해보기
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "case"}
            onClick={() => onChangeView("case")}
            className={
              view === "case"
                ? "cursor-pointer border-b-2 border-[var(--wb-accent)] pb-1 font-semibold text-[var(--wb-ink)]"
                : "cursor-pointer border-b-2 border-transparent pb-1 text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)]"
            }
          >
            문제·해결·결과
          </button>
        </div>
      )}
    </div>
  );
}

export function CaseStudyPanel({ item }: { item: CaseStudyItem }) {
  const problemItems = splitSummaryItems(item.problem, "sentences");
  const solutionItems = splitSummaryItems(item.solution, "sentences");

  return (
    <div className="grid divide-y divide-[var(--wb-hairline)] border-t border-[var(--wb-hairline)] md:grid-cols-3 md:divide-x md:divide-y-0">
      <EditorialSummaryBlock
        tone="problem"
        title="문제"
        items={problemItems}
        className="py-5 md:py-5 md:pr-6"
      />
      <EditorialSummaryBlock
        tone="solution"
        title="해결"
        items={solutionItems}
        className="py-5 md:px-6"
      />
      <EditorialSummaryBlock
        tone="result"
        title="결과 및 검증"
        items={item.results}
        className="py-5 md:pl-6"
      />
    </div>
  );
}
