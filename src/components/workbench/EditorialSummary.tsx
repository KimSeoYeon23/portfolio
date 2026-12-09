import { tokenizeMetricHighlights } from "@/lib/text-format";

export type SummaryTone = "problem" | "solution" | "result";

export const SUMMARY_TONE_STYLES: Record<
  SummaryTone,
  {
    index: string;
    label: string;
    indexClass: string;
    bulletClass: string;
    bodyClass: string;
    metricClass: string;
  }
> = {
  problem: {
    index: "01",
    label: "문제",
    indexClass: "text-[var(--wb-accent)]",
    bulletClass: "bg-[var(--wb-accent)]/75",
    bodyClass: "text-[var(--wb-ink)]/85",
    metricClass:
      "font-mono font-semibold text-[var(--wb-ink)] underline decoration-[var(--wb-accent)]/55 decoration-1 underline-offset-[3px]",
  },
  solution: {
    index: "02",
    label: "해결",
    indexClass: "text-[var(--wb-muted)]",
    bulletClass: "bg-[var(--wb-muted)]",
    bodyClass: "text-[var(--wb-ink)]/85",
    metricClass: "font-mono font-semibold text-[var(--wb-ink)]",
  },
  result: {
    index: "03",
    label: "결과",
    indexClass: "text-[var(--wb-pass)]",
    bulletClass: "bg-[var(--wb-pass)]",
    bodyClass: "text-[var(--wb-ink)]/92",
    metricClass: "font-mono font-semibold text-[var(--wb-pass)]",
  },
};

export function HighlightedMetricText({
  text,
  tone,
}: {
  text: string;
  tone: SummaryTone;
}) {
  const metricClass = SUMMARY_TONE_STYLES[tone].metricClass;
  const tokens = tokenizeMetricHighlights(text);

  return (
    <>
      {tokens.map((token, idx) =>
        token.isMetric ? (
          <span key={`${idx}-${token.text}`} className={metricClass}>
            {token.text}
          </span>
        ) : (
          <span key={`${idx}-${token.text}`}>{token.text}</span>
        )
      )}
    </>
  );
}

export function EditorialSummaryBlock({
  tone,
  title,
  items,
  className = "",
  headingAs: Heading = "h4",
}: {
  tone: SummaryTone;
  title?: string;
  items: string[];
  className?: string;
  headingAs?: "h3" | "h4";
}) {
  const styles = SUMMARY_TONE_STYLES[tone];

  return (
    <section className={className}>
      <div className="flex items-baseline gap-2">
        <span className={`font-mono text-xs font-semibold ${styles.indexClass}`}>
          {styles.index}
        </span>
        <Heading className="text-sm font-bold tracking-tight text-[var(--wb-ink)]">
          {title ?? styles.label}
        </Heading>
      </div>
      <ul className={`mt-2.5 space-y-2 text-sm leading-[1.68] ${styles.bodyClass}`}>
        {items.map((item, idx) => (
          <li key={`${idx}-${item}`} className="flex items-start gap-2.5">
            <span
              className={`mt-2.5 size-1 shrink-0 rounded-full ${styles.bulletClass}`}
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1">
              <HighlightedMetricText text={item} tone={tone} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
