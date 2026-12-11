"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { HighlightedMetricText } from "@/components/workbench/EditorialSummary";
import { ProjectDetailModal } from "@/components/workbench/ProjectDetailModal";
import { ProjectScreenPreview } from "@/components/workbench/ProjectScreenPreview";
import { goToStageDemo } from "@/components/workbench/ProjectStage";
import { TechStack } from "@/components/workbench/TechStack";
import {
  ARCHIVE_PROJECTS,
  PERSONAL_PROJECTS,
  getScreenSourceMeta,
  type ArchiveProject,
} from "@/lib/mock-data";

type ArchiveFilter = "all" | "company" | "personal";

// ponytail: period가 "YYYY.MM - …" 형식이라 문자열 역순 정렬 = 최신순 (sort는 안정 정렬이라 같은 달은 원래 순서 유지)
const ALL_PROJECTS: ArchiveProject[] = [
  ...ARCHIVE_PROJECTS,
  ...PERSONAL_PROJECTS,
].sort((a, b) => b.period.localeCompare(a.period));

function ProjectRow({
  project,
  onSelect,
}: {
  project: ArchiveProject;
  onSelect: (project: ArchiveProject) => void;
}) {
  const leadScreen = project.screens[0];
  const leadSourceMeta = getScreenSourceMeta(leadScreen.sourceKind);

  return (
    <li className="grid grid-cols-1 gap-x-7 gap-y-3 border-t border-[var(--wb-hairline)] py-7 sm:grid-cols-[200px_1fr] lg:grid-cols-[136px_240px_1fr]">
      <p className="flex flex-wrap gap-x-3 text-xs text-[var(--wb-muted)] sm:col-span-2 lg:col-span-1 lg:flex-col lg:gap-0.5 lg:pt-0.5">
        <span className="font-mono whitespace-nowrap text-[var(--wb-ink)]">{project.period}</span>
        <span>{project.companyLabel}</span>
      </p>

      <div>
        <button
          type="button"
          onClick={() => onSelect(project)}
          // 제목 버튼과 같은 동작이라 탭 순서·스크린리더에서는 제외 (행마다 탭 정지 1회)
          tabIndex={-1}
          aria-hidden="true"
          className="block w-full cursor-pointer overflow-hidden border border-[var(--wb-hairline)] bg-[var(--wb-elevated)] transition-colors hover:border-[var(--wb-accent)]"
        >
          <ProjectScreenPreview
            screenId={leadScreen.id}
            title={leadScreen.title}
            imageSrc={leadScreen.imageSrc}
            imageFit={leadScreen.imageFit}
            sizes="(max-width: 640px) 100vw, 240px"
          />
        </button>
        <p className="mt-1.5 text-xs text-[var(--wb-muted)]">
          화면 {project.screens.length}장
          {leadSourceMeta.cardBadgeLabel && ` · ${leadSourceMeta.cardBadgeLabel}`}
        </p>
      </div>

      <div className="min-w-0">
        <h3 className="text-base font-bold leading-snug text-[var(--wb-ink)]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="cursor-pointer text-left transition-colors hover:text-[var(--wb-accent)]"
          >
            {project.name}
          </button>
        </h3>

        <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-[var(--wb-muted)]">
          {project.summary}
        </p>

        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--wb-ink)]">
          {project.highlights.map((highlight) => (
            <li key={highlight}>
              <HighlightedMetricText text={highlight} tone="result" />
            </li>
          ))}
        </ul>

        <TechStack stack={project.stack} className="mt-3" />

        {(project.liveDemoAnchor || project.serviceUrl || project.githubUrl) && (
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            {project.liveDemoAnchor && (
              <a
                href={project.liveDemoAnchor}
                onClick={(event) => {
                  event.preventDefault();
                  goToStageDemo(event.currentTarget.hash);
                }}
                className="-my-1 py-1 font-medium text-[var(--wb-pass)] hover:underline"
              >
                라이브 데모
              </a>
            )}
            {project.serviceUrl && (
              <a
                href={project.serviceUrl}
                target="_blank"
                rel="noreferrer"
                className="-my-1 inline-flex items-center gap-1 py-1 font-medium text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] hover:underline"
              >
                <span>서비스</span>
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="-my-1 inline-flex items-center gap-1 py-1 font-medium text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] hover:underline"
              >
                <span>GitHub</span>
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

export function CareerArchive() {
  const [filter, setFilter] = useState<ArchiveFilter>("all");
  const [selectedProject, setSelectedProject] = useState<ArchiveProject | null>(
    null
  );

  const visibleProjects =
    filter === "all"
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((project) => project.category === filter);

  const filterOptions: Array<{
    id: ArchiveFilter;
    label: string;
    count: number;
  }> = [
    { id: "all", label: "전체", count: ALL_PROJECTS.length },
    { id: "company", label: "회사 프로젝트", count: ARCHIVE_PROJECTS.length },
    { id: "personal", label: "개인 프로젝트", count: PERSONAL_PROJECTS.length },
  ];

  return (
    <section
      id="archive"
      className="border-t border-[var(--wb-hairline)] py-12 sm:py-16"
    >
      <span id="personal" className="sr-only" />
      <div className="mx-auto max-w-[1040px] space-y-6 px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[var(--wb-ink)] sm:text-[22px]">
              경력 및 개인 프로젝트
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--wb-muted)]">
              포그리트 (<span className="font-mono">2023.12–</span>현재) · 니아랩스 (
              <span className="font-mono">2021.12–2023.02</span>) · 개인 프로젝트 — 화면이나 제목을 누르면 화면 샘플과 상세 구현 내용을 확인할 수 있습니다.
            </p>
          </div>

          <div
            role="group"
            aria-label="프로젝트 분류 필터"
            className="flex flex-wrap items-center gap-5"
          >
            {filterOptions.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  aria-pressed={isActive}
                  className={
                    isActive
                      ? "inline-flex cursor-pointer items-center gap-1.5 border-b-2 border-[var(--wb-accent)] pb-1 text-sm font-semibold text-[var(--wb-ink)]"
                      : "inline-flex cursor-pointer items-center gap-1.5 border-b-2 border-transparent pb-1 text-sm text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)]"
                  }
                >
                  <span>{option.label}</span>
                  <span className="font-mono text-xs">{option.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <ol className="border-b border-[var(--wb-hairline)]">
          {visibleProjects.map((project) => (
            <ProjectRow
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </ol>
      </div>

      {selectedProject && (
        <ProjectDetailModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
