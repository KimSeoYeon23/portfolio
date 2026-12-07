"use client";

import { useState } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProjectDetailModal } from "@/components/workbench/ProjectDetailModal";
import { ProjectScreenPreview } from "@/components/workbench/ProjectScreenPreview";
import {
  ARCHIVE_PROJECTS,
  PERSONAL_PROJECTS,
  getScreenSourceMeta,
  type ArchiveProject,
} from "@/lib/mock-data";

type ArchiveFilter = "all" | "company" | "personal";

const ALL_PROJECTS: ArchiveProject[] = [
  ...ARCHIVE_PROJECTS,
  ...PERSONAL_PROJECTS,
];

function ProjectCard({
  project,
  onSelect,
}: {
  project: ArchiveProject;
  onSelect: (project: ArchiveProject) => void;
}) {
  const leadScreen = project.screens[0];
  const leadSourceMeta = getScreenSourceMeta(leadScreen.sourceKind);

  return (
    <article className="group flex flex-col overflow-hidden rounded border border-[var(--wb-hairline)] bg-[var(--wb-panel)] transition-colors hover:border-[var(--wb-accent)]/70">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="flex w-full flex-1 cursor-pointer flex-col text-left focus-visible:outline-none"
      >
        <div className="relative w-full overflow-hidden border-b border-[var(--wb-hairline)] bg-[var(--wb-elevated)]">
          {leadSourceMeta.cardBadgeLabel && (
            <span className="absolute top-2.5 right-2.5 z-10 rounded-sm border border-white/15 bg-black/78 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-tight text-white backdrop-blur-xs">
              {leadSourceMeta.cardBadgeLabel}
            </span>
          )}
          <ProjectScreenPreview
            screenId={leadScreen.id}
            title={leadScreen.title}
            imageSrc={leadScreen.imageSrc}
            imageFit={leadScreen.imageFit}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 330px"
          />
        </div>

        <div className="flex w-full flex-1 flex-col p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--wb-muted)]">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[var(--wb-ink)]">
                {project.companyLabel}
              </span>
              <span className="font-mono">{project.period}</span>
            </div>
            {project.liveDemoAnchor && (
              <Badge variant="pass">라이브 데모</Badge>
            )}
          </div>

          <h3 className="mt-1.5 text-[15px] font-bold leading-snug text-[var(--wb-ink)] transition-colors group-hover:text-[var(--wb-accent)]">
            {project.name}
          </h3>

          <p className="mt-1.5 text-xs leading-relaxed text-[var(--wb-muted)]">
            {project.summary}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.highlights.map((highlight) => (
              <Badge key={highlight} variant="default">
                {highlight}
              </Badge>
            ))}
          </div>

          <p className="mt-auto pt-3 text-[11px] leading-relaxed text-[var(--wb-muted)]">
            {project.stack}
          </p>
        </div>
      </button>

      <div className="flex items-center justify-between gap-2 border-t border-[var(--wb-hairline)] px-4 py-2.5 text-xs">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex cursor-pointer items-center gap-1 font-medium text-[var(--wb-accent)] transition-opacity hover:opacity-80"
        >
          <span>화면 {project.screens.length}장 · 상세 보기</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </button>

        {(project.serviceUrl || project.githubUrl) && (
          <div className="flex items-center gap-3">
            {project.serviceUrl && (
              <a
                href={project.serviceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] hover:underline"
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
                className="inline-flex items-center gap-1 font-medium text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)] hover:underline"
              >
                <span>GitHub</span>
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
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
              <span className="font-mono">2021.12–2023.02</span>) · 개인 프로젝트 — 카드를 클릭하면 화면 샘플과 상세 구현 내용을 확인할 수 있습니다.
            </p>
          </div>

          <div
            role="group"
            aria-label="프로젝트 분류 필터"
            className="flex flex-wrap items-center gap-2"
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
                      ? "inline-flex cursor-pointer items-center gap-1.5 rounded bg-[var(--wb-accent)] px-3 py-1.5 text-xs font-semibold text-[var(--wb-accent-ink)]"
                      : "inline-flex cursor-pointer items-center gap-1.5 rounded border border-[var(--wb-hairline)] bg-[var(--wb-panel)] px-3 py-1.5 text-xs font-medium text-[var(--wb-muted)] transition-colors hover:text-[var(--wb-ink)]"
                  }
                >
                  <span>{option.label}</span>
                  <span className="font-mono text-[11px] opacity-85">
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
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
