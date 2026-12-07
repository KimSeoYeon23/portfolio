export function WorkbenchFooter() {
  return (
    <footer className="border-t border-[var(--wb-hairline)] bg-[var(--wb-panel)]/50 py-6">
      <div className="mx-auto flex max-w-[1040px] flex-col gap-3 px-5 text-xs text-[var(--wb-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <div>
            WCAG AA+ 고대비 · 키보드 내비게이션 · prefers-reduced-motion 지원
          </div>
          <div>
            김서연 · Frontend Developer · 세종사이버대학교 소프트웨어공학과 졸업 (2026.08)
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href="mailto:tjdus3431@daum.net"
            className="text-[var(--wb-ink)] transition-colors hover:text-[var(--wb-accent)] hover:underline"
          >
            tjdus3431@daum.net
          </a>
          <a
            href="https://github.com/KimSeoYeon23"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--wb-ink)] hover:underline"
          >
            GitHub
          </a>
          <a
            href="https://kimseoyeon23.github.io/"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--wb-ink)] hover:underline"
          >
            Blog
          </a>
        </div>
      </div>
    </footer>
  );
}
