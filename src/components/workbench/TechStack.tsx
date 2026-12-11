import { Badge } from "@/components/ui/badge";

// 기술 스택 칩 색: simple-icons 공식 브랜드 색. 버전 숫자("React 19")는 떼고 찾는다.
// ponytail: 브랜드 색이 검정이거나 없는 기술(Next.js·Notion·OpenAI·WebSocket·Zustand·CKEditor·amCharts)은 잉크색으로 둔다.
const TECH_COLORS: Record<string, string> = {
  React: "#61DAFB",
  TypeScript: "#3178C6",
  FastAPI: "#009688",
  "MySQL/MariaDB": "#4479A1",
  MySQL: "#4479A1",
  RabbitMQ: "#FF6600",
  "TanStack Query": "#FF4154",
  "Vue.js": "#4FC08D",
  Vuex: "#4FC08D",
  PNPM: "#F69220",
  Vite: "#9135FF",
  "Canvas API": "#E34F26",
  ECharts: "#AA344D",
  EJS: "#B4CA65",
  "Web3.js": "#F16822",
  IPFS: "#65C2CB",
  Laravel: "#FF2D20",
  "Node.js": "#5FA04E",
  Stryker: "#E74C3C",
};

// stack은 레코드 형식 그대로 "A · B · C". span만 써서 button 안에도 넣을 수 있다.
export function TechStack({
  stack,
  className = "",
}: {
  stack: string;
  className?: string;
}) {
  const items = stack
    .split("·")
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <span className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((tech) => {
        const color = TECH_COLORS[tech.replace(/\s+\d+$/, "")] ?? "var(--wb-ink)";
        return (
          <Badge
            key={tech}
            variant="outline"
            className="text-[var(--wb-ink)]"
            style={{
              borderColor: `color-mix(in srgb, ${color} 45%, transparent)`,
              backgroundColor: `color-mix(in srgb, ${color} 10%, transparent)`,
            }}
          >
            <span
              className="size-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            {tech}
          </Badge>
        );
      })}
    </span>
  );
}
