import { EditorialSummaryBlock } from "@/components/workbench/EditorialSummary";
import type { CaseStudyItem } from "@/lib/mock-data";
import { splitSummaryItems } from "@/lib/text-format";

export function ProjectStageHeader({ title }: { title: string }) {
  return (
    <h2 className="text-xl font-bold tracking-tight text-[var(--wb-ink)] sm:text-[22px]">
      {title}
    </h2>
  );
}

// 지표 3칸 → 문제·해결·결과 순서로 먼저 보여 주고, 데모는 각 데모 컴포넌트가 이 아래에 둔다.
export function CaseStudyPanel({ item }: { item: CaseStudyItem }) {
  const problemItems = splitSummaryItems(item.problem, "sentences");
  const solutionItems = splitSummaryItems(item.solution, "sentences");

  return (
    <div>
      <dl className="grid divide-y divide-[var(--wb-hairline)] border-y border-[var(--wb-hairline)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {item.metrics.map((metric) => (
          <div
            key={metric.label}
            className="py-3 sm:px-4 sm:first:pl-0 sm:last:pr-0"
          >
            <dt className="flex items-center gap-1.5 text-xs text-[var(--wb-muted)]">
              <span
                className="size-1.5 shrink-0 rounded-full bg-[var(--wb-pass)]"
                aria-hidden="true"
              />
              {metric.label}
            </dt>
            <dd className="mt-1 font-mono text-sm font-bold tracking-tight text-[var(--wb-ink)] sm:text-base">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid divide-y divide-[var(--wb-hairline)] md:grid-cols-3 md:divide-x md:divide-y-0">
        <EditorialSummaryBlock
          tone="problem"
          title="문제"
          headingAs="h3"
          items={problemItems}
          className="py-5 md:py-5 md:pr-6"
        />
        <EditorialSummaryBlock
          tone="solution"
          title="해결"
          headingAs="h3"
          items={solutionItems}
          className="py-5 md:px-6"
        />
        <EditorialSummaryBlock
          tone="result"
          title="결과 및 검증"
          headingAs="h3"
          items={item.results}
          className="py-5 md:pl-6"
        />
      </div>
    </div>
  );
}
