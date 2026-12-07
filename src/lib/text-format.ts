export type MetricToken = {
  text: string;
  isMetric: boolean;
};

const METRIC_PATTERN_SOURCE = [
  String.raw`\$?\d[\d.,]*(?:%|KB|MB|ms|초|회|장|건)?\s*→\s*\$?\d[\d.,]*(?:%|KB|MB|ms|초|회|장|건)?`,
  String.raw`\d+(?:\.\d+)?×\d+(?:\.\d+)?px`,
  String.raw`\d+(?:\.\d+)?~\d+(?:\.\d+)?`,
  String.raw`[+-]?\d+(?:\.\d+)?%`,
  String.raw`\$\d+(?:\.\d+)?`,
  String.raw`\d[\d.,]*(?:\s*(?:move\/s|click\/s)|(?:KB|MB|ms|px|초|분|주|회|장|건|종|개|단계))`,
].join("|");

export const splitSummaryItems = (
  text: string,
  mode: "sentences" | "results"
): string[] => {
  const normalized = text.trim();
  if (!normalized) return [];

  if (mode === "sentences") {
    return normalized
      .split(/(?<=[다함음요]\.)\s+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  const items: string[] = [];
  let depth = 0;
  let start = 0;

  for (let i = 0; i < normalized.length; i += 1) {
    const ch = normalized[i];
    if (ch === "(") {
      depth += 1;
    } else if (ch === ")") {
      depth = Math.max(0, depth - 1);
    } else if (
      ch === "," &&
      depth === 0 &&
      i + 1 < normalized.length &&
      /\s/.test(normalized[i + 1])
    ) {
      const segment = normalized.slice(start, i).trim();
      if (segment) items.push(segment);
      start = i + 1;
      while (start < normalized.length && /\s/.test(normalized[start])) {
        start += 1;
      }
      i = start - 1;
    }
  }

  const tail = normalized.slice(start).trim();
  if (tail) items.push(tail);
  return items;
};

export const tokenizeMetricHighlights = (text: string): MetricToken[] => {
  if (!text) return [];

  const regex = new RegExp(METRIC_PATTERN_SOURCE, "g");
  const tokens: MetricToken[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(regex)) {
    const matched = match[0];
    const index = match.index ?? 0;

    if (index > lastIndex) {
      tokens.push({
        text: text.slice(lastIndex, index),
        isMetric: false,
      });
    }

    tokens.push({
      text: matched,
      isMetric: true,
    });
    lastIndex = index + matched.length;
  }

  if (lastIndex < text.length) {
    tokens.push({
      text: text.slice(lastIndex),
      isMetric: false,
    });
  }

  return tokens;
};
