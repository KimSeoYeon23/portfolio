import { EditorialSummaryBlock } from "@/components/workbench/EditorialSummary";
import { getArchiveProject, type ArchiveProjectId } from "@/lib/mock-data";
import { splitSummaryItems } from "@/lib/text-format";

export function ProjectStageHeader({ title }: { title: string }) {
  return (
    <h2 className="text-xl font-bold tracking-tight text-[var(--wb-ink)] sm:text-[22px]">
      {title}
    </h2>
  );
}

// 문제·해결·결과를 위아래 행으로 쌓는다. md+: 왼쪽 제목 / 오른쪽 목록, lg+: 목록 2단(위→아래로 읽고 다음 단).
// ponytail: EditorialSummaryBlock 내부 ul/li를 자식 선택자로 잡는다. 모달은 같은 블록을 세로 1단으로 그대로 쓴다.
const CASE_ROW_CLASS =
  "py-5 md:grid md:grid-cols-[7rem_1fr] md:gap-x-6 md:[&>ul]:mt-0 lg:[&>ul]:columns-2 lg:[&>ul]:gap-x-8 [&_li]:break-inside-avoid";

// 지표 3칸 → 문제·해결·결과 순서로 먼저 보여 주고, 데모는 각 데모 컴포넌트가 이 아래에 둔다.
// 글은 경력 목록과 같은 프로젝트 레코드에서 읽는다.
export function CaseStudyPanel({ projectId }: { projectId: ArchiveProjectId }) {
  const project = getArchiveProject(projectId);
  const problemItems = splitSummaryItems(project.problem, "sentences");
  const solutionItems = splitSummaryItems(project.solution, "sentences");
  const resultItems = splitSummaryItems(project.result, "results");

  return (
    <div>
      <dl className="grid divide-y divide-[var(--wb-hairline)] border-y border-[var(--wb-hairline)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {project.metrics?.map((metric) => (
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

      <div className="divide-y divide-[var(--wb-hairline)]">
        <EditorialSummaryBlock
          tone="problem"
          title="문제"
          headingAs="h3"
          items={problemItems}
          className={CASE_ROW_CLASS}
        />
        <EditorialSummaryBlock
          tone="solution"
          title="해결"
          headingAs="h3"
          items={solutionItems}
          className={CASE_ROW_CLASS}
        />
        <EditorialSummaryBlock
          tone="result"
          title="결과 및 검증"
          headingAs="h3"
          items={resultItems}
          className={CASE_ROW_CLASS}
        />
      </div>
    </div>
  );
}
