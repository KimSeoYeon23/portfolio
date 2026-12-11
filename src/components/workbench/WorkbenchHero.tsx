import { TechStack } from "@/components/workbench/TechStack";

export function WorkbenchHero() {
  return (
    <section
      id="top"
      className="border-b border-[var(--wb-hairline)] py-10 sm:py-14"
    >
      <div className="mx-auto grid max-w-[1040px] grid-cols-1 gap-8 px-5 sm:px-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
        <div>
          <h1 className="text-2xl font-bold leading-[1.38] tracking-[-0.03em] text-[var(--wb-ink)] sm:text-[34px]">
            프론트엔드 개발자 김서연입니다.
          </h1>
          <p className="mt-3.5 text-sm leading-relaxed text-[var(--wb-muted)]">
            포그리트에서 실시간 히트맵과 AI 웹 접근성 검수 서비스를 개발하고 있습니다. 아래에서 주요 작업을 직접 조작해 볼 수 있습니다.
          </p>
        </div>

        <aside
          aria-label="경력 및 기술 요약"
          className="space-y-3 border-t border-[var(--wb-hairline)] pt-5 text-xs leading-relaxed lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0"
        >
          <div>
            <div className="text-xs text-[var(--wb-muted)]">경력</div>
            <div className="mt-0.5 font-medium text-[var(--wb-ink)]">
              4년차 · 포그리트 (<span className="font-mono">2023.12–</span>현재)
            </div>
            <div className="text-[var(--wb-muted)]">
              니아랩스 (<span className="font-mono">2021.12–2023.02</span>)
            </div>
          </div>

          <div>
            <div className="text-xs text-[var(--wb-muted)]">주력</div>
            <TechStack stack="React 19 · TypeScript · Vue.js · Next.js" className="mt-1" />
          </div>

          <div>
            <div className="text-xs text-[var(--wb-muted)]">학력</div>
            <div className="mt-0.5 font-medium text-[var(--wb-ink)]">
              세종사이버대학교 소프트웨어공학과 (
              <span className="font-mono">2026.08</span>)
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
