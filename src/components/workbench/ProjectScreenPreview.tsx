import type * as React from "react";
import Image from "next/image";
import type { ProjectScreenId } from "@/lib/mock-data";

export const ALL_SCREEN_IDS: readonly ProjectScreenId[] = [
  "axium-review",
  "axium-lock",
  "axium-batch",
  "swas-summary",
  "swas-evidence",
  "swas-pdf",
  "knitlog-pdf",
  "knitlog-cid",
  "knitlog-bundle",
  "heatmap-live",
  "heatmap-group",
  "heatmap-guard",
  "beusable-charts",
  "beusable-contact",
  "beusable-table",
  "nialabs-nft",
  "nialabs-alert",
  "worklog-collect",
  "worklog-notion",
  "worklog-resume",
];

type Tone = "default" | "accent" | "pass" | "warn" | "fail";

function toneColor(tone: Tone) {
  switch (tone) {
    case "accent":
      return "var(--wb-accent)";
    case "pass":
      return "var(--wb-pass)";
    case "warn":
      return "var(--wb-warn)";
    case "fail":
      return "var(--wb-fail)";
    default:
      return "var(--wb-muted)";
  }
}

function ScreenFrame({
  url,
  badge,
  tone = "default",
  children,
}: {
  url: string;
  badge: string;
  tone?: Tone;
  children: React.ReactNode;
}) {
  const color = toneColor(tone);
  return (
    <>
      <rect width="640" height="400" fill="var(--wb-elevated)" />
      <rect width="640" height="34" fill="var(--wb-panel)" />
      <line
        x1="0"
        y1="34"
        x2="640"
        y2="34"
        stroke="var(--wb-hairline)"
        strokeWidth="1"
      />
      <circle cx="18" cy="17" r="3.5" fill="var(--wb-muted)" fillOpacity="0.45" />
      <circle cx="30" cy="17" r="3.5" fill="var(--wb-muted)" fillOpacity="0.45" />
      <circle cx="42" cy="17" r="3.5" fill="var(--wb-muted)" fillOpacity="0.45" />

      <rect
        x="62"
        y="7"
        width="310"
        height="20"
        rx="3"
        fill="var(--wb-elevated)"
        stroke="var(--wb-hairline)"
      />
      <text
        x="72"
        y="20"
        fill="var(--wb-muted)"
        fontSize="10"
        fontFamily="var(--font-mono)"
      >
        {url}
      </text>

      <rect
        x="514"
        y="7"
        width="110"
        height="20"
        rx="3"
        fill={color}
        fillOpacity="0.14"
        stroke={color}
        strokeOpacity="0.45"
      />
      <text
        x="569"
        y="20"
        textAnchor="middle"
        fill={color}
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-mono)"
      >
        {badge}
      </text>

      {children}
    </>
  );
}

function Panel({
  x,
  y,
  w,
  h,
  tone = "default",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: Tone;
}) {
  const isDefault = tone === "default";
  const color = toneColor(tone);
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="4"
      fill="var(--wb-panel)"
      stroke={isDefault ? "var(--wb-hairline)" : color}
      strokeOpacity={isDefault ? 1 : 0.65}
    />
  );
}

function Pill({
  x,
  y,
  w,
  h = 20,
  label,
  tone = "default",
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  tone?: Tone;
}) {
  const color = toneColor(tone);
  return (
    <>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="3"
        fill={color}
        fillOpacity="0.14"
        stroke={color}
        strokeOpacity="0.45"
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + 3.5}
        textAnchor="middle"
        fill={tone === "default" ? "var(--wb-ink)" : color}
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-sans)"
      >
        {label}
      </text>
    </>
  );
}

function renderAxiumReview() {
  const steps = ["1. 수집", "2. OCR", "3. 규칙 엔진", "4. AI 검토", "5. 검수 대기"];
  const rows = [
    { id: "#01", label: "버튼 24×24px 겹침", state: "보류", tone: "warn" as Tone, active: true },
    { id: "#02", label: "텍스트 명도 대비 3.1:1", state: "수정 요청", tone: "accent" as Tone, active: false },
    { id: "#03", label: "배너 대체 텍스트 누락", state: "승인", tone: "pass" as Tone, active: false },
    { id: "#04", label: "모달 초점 이동 순서", state: "승인", tone: "pass" as Tone, active: false },
  ];

  return (
    <ScreenFrame url="axium.internal/audit/dom-order" badge="5-STAGE LIVE" tone="pass">
      <Panel x={16} y={46} w={608} h={48} />
      {steps.map((step, idx) => {
        const sx = 28 + idx * 120;
        const isCurrent = idx === 3;
        const done = idx < 3;
        return (
          <g key={step}>
            <rect
              x={sx}
              y={57}
              width="104"
              height="26"
              rx="3"
              fill={isCurrent ? "var(--wb-accent)" : done ? "var(--wb-pass)" : "var(--wb-elevated)"}
              fillOpacity={isCurrent || done ? 0.16 : 1}
              stroke={isCurrent ? "var(--wb-accent)" : done ? "var(--wb-pass)" : "var(--wb-hairline)"}
            />
            <text
              x={sx + 52}
              y={74}
              textAnchor="middle"
              fill={isCurrent ? "var(--wb-accent)" : done ? "var(--wb-pass)" : "var(--wb-muted)"}
              fontSize="11"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              {step}
            </text>
          </g>
        );
      })}

      <Panel x={16} y={106} w={236} h={278} />
      <text x="30" y="129" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        DOM 요소 순서 보기 (1/4)
      </text>
      {rows.map((row, idx) => {
        const ry = 144 + idx * 56;
        return (
          <g key={row.id}>
            <rect
              x="28"
              y={ry}
              width="212"
              height="46"
              rx="3"
              fill={row.active ? "var(--wb-accent)" : "var(--wb-elevated)"}
              fillOpacity={row.active ? 0.12 : 1}
              stroke={row.active ? "var(--wb-accent)" : "var(--wb-hairline)"}
            />
            <text x="38" y={ry + 19} fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-mono)">
              {row.id}
            </text>
            <text x="38" y={ry + 36} fill="var(--wb-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
              {row.label}
            </text>
            <Pill x={176} y={ry + 12} w={56} label={row.state} tone={row.tone} />
          </g>
        );
      })}

      <Panel x={264} y={106} w={360} h={278} />
      <text x="280" y="129" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        인접 요소 겹침 영역 검사 (24×24px)
      </text>
      <Pill x={526} y={114} w={84} label="근거 부족 보류" tone="warn" />

      <rect
        x="280"
        y="146"
        width="328"
        height="156"
        rx="4"
        fill="var(--wb-elevated)"
        stroke="var(--wb-hairline)"
      />
      <rect
        x="316"
        y="194"
        width="148"
        height="46"
        rx="3"
        fill="var(--wb-panel)"
        stroke="var(--wb-hairline)"
      />
      <text x="390" y="221" textAnchor="middle" fill="var(--wb-ink)" fontSize="12" fontFamily="var(--font-sans)">
        장바구니 담기
      </text>
      <rect
        x="434"
        y="214"
        width="126"
        height="46"
        rx="3"
        fill="var(--wb-panel)"
        stroke="var(--wb-accent)"
        strokeDasharray="4 3"
      />
      <text x="497" y="241" textAnchor="middle" fill="var(--wb-ink)" fontSize="12" fontFamily="var(--font-sans)">
        닫기 ✕
      </text>
      <rect
        x="434"
        y="214"
        width="30"
        height="26"
        fill="var(--wb-warn)"
        fillOpacity="0.28"
        stroke="var(--wb-warn)"
      />
      <text x="449" y="182" textAnchor="middle" fill="var(--wb-warn)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
        24×24px Overlap
      </text>

      <Pill x={280} y={322} w={96} h={34} label="승인" tone="pass" />
      <Pill x={392} y={322} w={104} h={34} label="수정 요청" tone="warn" />
      <Pill x={512} y={322} w={96} h={34} label="반려" tone="fail" />
    </ScreenFrame>
  );
}

function renderAxiumLock() {
  return (
    <ScreenFrame url="axium.internal/review/hash-lock" badge="SHA-256 LOCKED" tone="accent">
      <Panel x={16} y={46} w={608} h={46} />
      <text x="30" y="74" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        최종 판정 SHA-256 정규화 잠금 및 후속 AI 재검수 이력 주입
      </text>
      <Pill x={534} y={59} w={76} label="이력 주입됨" tone="pass" />

      <Panel x={16} y={104} w={280} h={146} />
      <text x="30" y="128" fill="var(--wb-muted)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
        정규화 JSON (Canonicalized)
      </text>
      <rect x="30" y="138" width="252" height="96" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="42" y="160" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-mono)">
        {`{"itemId": "ax-104",`}
      </text>
      <text x="42" y="180" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-mono)">
        {` "verdict": "approve",`}
      </text>
      <text x="42" y="200" fill="var(--wb-accent)" fontSize="11" fontFamily="var(--font-mono)">
        {` "reason": "시각 겹침 보류"}`}
      </text>
      <text x="42" y="220" fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-sans)">
        키 순서 무관 동일 다이제스트 생성
      </text>

      <line x1="302" y1="176" x2="334" y2="176" stroke="var(--wb-accent)" strokeWidth="2" />
      <polygon points="332,171 340,176 332,181" fill="var(--wb-accent)" />

      <Panel x={344} y={104} w={280} h={146} tone="pass" />
      <text x="358" y="128" fill="var(--wb-pass)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">
        SHA-256 최종 결정 해시 잠금
      </text>
      <rect x="358" y="142" width="252" height="44" rx="3" fill="var(--wb-pass)" fillOpacity="0.12" stroke="var(--wb-pass)" strokeOpacity="0.4" />
      <text x="370" y="168" fill="var(--wb-pass)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">
        9f4c82d1a07b...3e41b88c
      </text>
      <text x="358" y="210" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">
        상태: 잠금 완료 (재검수 변조 차단)
      </text>
      <text x="358" y="230" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        HttpOnly · SameSite=Strict 세션 검증
      </text>

      <Panel x={16} y={262} w={608} h={122} />
      <text x="30" y="288" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        후속 AI 재검수 프롬프트 컨텍스트 연계
      </text>
      <rect x="30" y="302" width="272" height="64" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="44" y="324" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        재검수 전 (독립 판정)
      </text>
      <text x="44" y="348" fill="var(--wb-warn)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        오판 · 재보류 반복 (문맥 누락)
      </text>

      <rect x="318" y="302" width="292" height="64" rx="3" fill="var(--wb-pass)" fillOpacity="0.1" stroke="var(--wb-pass)" strokeOpacity="0.45" />
      <text x="332" y="324" fill="var(--wb-pass)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
        사람 판단 이력 주입 후
      </text>
      <text x="332" y="348" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        선행 사유 반영 · 판정 일관성 확보
      </text>
    </ScreenFrame>
  );
}

function renderAxiumBatch() {
  const cards = [
    { name: "묶음 #1 · 내비게이션", tag: "원본 14장", tone: "pass" as Tone, status: "문맥 확보" },
    { name: "묶음 #2 · 장바구니 모달", tag: "겹침 보류", tone: "warn" as Tone, status: "24×24 검출" },
    { name: "묶음 #3 · 푸터 링크", tag: "원본 12장", tone: "pass" as Tone, status: "통과 완료" },
  ];

  return (
    <ScreenFrame url="axium.internal/batch/compare" badge="100 → 40 (-60%)" tone="pass">
      <Panel x={16} y={46} w={608} h={56} />
      <text x="30" y="72" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        20장 초과 묶음 비교 &amp; 문맥 부족 22 → 0건 해소
      </text>
      <text x="30" y="90" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        전체 캡처 축소 후 원본 요소 단위 비교로 첨부 이미지 60% 절감
      </text>
      <Pill x={492} y={58} w={118} h={28} label="첨부 100 → 40장" tone="pass" />

      {cards.map((card, idx) => {
        const cx = 16 + idx * 208;
        return (
          <g key={card.name}>
            <Panel x={cx} y={114} w={192} h={204} />
            <text x={cx + 14} y={138} fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
              {card.name}
            </text>
            <rect
              x={cx + 14}
              y={150}
              width="164"
              height="104"
              rx="3"
              fill="var(--wb-elevated)"
              stroke="var(--wb-hairline)"
            />
            <rect x={cx + 28} y={168} width="136" height="16" rx="2" fill="var(--wb-panel)" stroke="var(--wb-hairline)" />
            <rect x={cx + 28} y={194} width="96" height="22" rx="2" fill={toneColor(card.tone)} fillOpacity="0.22" stroke={toneColor(card.tone)} strokeOpacity="0.6" />
            <rect x={cx + 28} y={224} width="120" height="14" rx="2" fill="var(--wb-panel)" />
            <Pill x={cx + 14} y={272} w={76} label={card.tag} tone={card.tone} />
            <text x={cx + 178} y={286} textAnchor="end" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
              {card.status}
            </text>
          </g>
        );
      })}

      <Panel x={16} y={330} w={608} h={54} />
      <text x="30" y="362" fill="var(--wb-ink)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">
        뮤테이션 점수 85.40% → 98.64% · MySQL 9.6 / MariaDB 12.3 테스트 통과
      </text>
    </ScreenFrame>
  );
}

function renderSwasSummary() {
  const rows = [
    { name: "메인 랜딩 검수", issues: "14건", status: "완료", time: "54.2ms" },
    { name: "결제 흐름 리포트", issues: "7건", status: "완료", time: "55.5ms" },
    { name: "회원가입 폼 점검", issues: "3건", status: "대기", time: "27.9ms" },
  ];

  return (
    <ScreenFrame url="swas.internal/reports/summary" badge="OVER() -31.4%" tone="pass">
      <Panel x={16} y={46} w={296} h={84} tone="warn" />
      <text x="30" y="68" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        Before · COUNT + 목록 분리 쿼리
      </text>
      <text x="30" y="102" fill="var(--wb-warn)" fontSize="22" fontWeight="700" fontFamily="var(--font-mono)">
        80.85 ms
      </text>
      <Pill x={228} y={84} w={70} label="2회 왕복" tone="warn" />

      <Panel x={328} y={46} w={296} h={84} tone="pass" />
      <text x="342" y="68" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        After · COUNT(*) OVER() 단일 쿼리
      </text>
      <text x="342" y="102" fill="var(--wb-pass)" fontSize="22" fontWeight="700" fontFamily="var(--font-mono)">
        55.48 ms
      </text>
      <Pill x={534} y={84} w={76} label="-31.4% 개선" tone="pass" />

      <Panel x={16} y={142} w={608} h={42} />
      <text x="32" y="168" fill="var(--wb-ink)" fontSize="12" fontFamily="var(--font-sans)">
        검색어: &quot;결제 CTA&quot;
      </text>
      <Pill x={398} y={153} w={212} label="검색 52.02 → 27.98ms (-46.2%)" tone="pass" />

      <Panel x={16} y={196} w={608} h={188} />
      <text x="32" y="220" fill="var(--wb-muted)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
        보고서명
      </text>
      <text x="290" y="220" fill="var(--wb-muted)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
        검수 이슈
      </text>
      <text x="410" y="220" fill="var(--wb-muted)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
        상태
      </text>
      <text x="546" y="220" fill="var(--wb-muted)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
        응답 시간
      </text>
      <line x1="28" y1="230" x2="612" y2="230" stroke="var(--wb-hairline)" />

      {rows.map((row, idx) => {
        const ry = 246 + idx * 44;
        return (
          <g key={row.name}>
            <text x="32" y={ry + 18} fill="var(--wb-ink)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">
              {row.name}
            </text>
            <text x="290" y={ry + 18} fill="var(--wb-ink)" fontSize="12" fontFamily="var(--font-mono)">
              {row.issues}
            </text>
            <Pill x={402} y={ry + 2} w={56} label={row.status} tone={row.status === "완료" ? "pass" : "default"} />
            <text x="546" y={ry + 18} fill="var(--wb-pass)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">
              {row.time}
            </text>
            {idx < rows.length - 1 && (
              <line x1="28" y1={ry + 32} x2="612" y2={ry + 32} stroke="var(--wb-hairline)" strokeOpacity="0.6" />
            )}
          </g>
        );
      })}
    </ScreenFrame>
  );
}

function renderSwasEvidence() {
  const items = [
    { x: 16, y: 106, title: "E-01 · CTA 버튼 대비", badge: "OTP 인증" },
    { x: 214, y: 106, title: "E-02 · 입력 폼 레이블", badge: "개별 캡처" },
    { x: 16, y: 248, title: "E-03 · 아이콘 대체 텍스트", badge: "개별 캡처" },
    { x: 214, y: 248, title: "E-04 · 키보드 포커스", badge: "개별 캡처" },
  ];

  return (
    <ScreenFrame url="swas.internal/share/otp-evidence" badge="OTP VERIFIED" tone="pass">
      <Panel x={16} y={46} w={608} h={48} />
      <text x="30" y="75" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        공유 보고서 증거 썸네일 (전체 캡처 fallback 제거 · OTP 인증)
      </text>
      <Pill x={534} y={60} w={76} label="인증 완료" tone="pass" />

      {items.map((item) => (
        <g key={item.title}>
          <Panel x={item.x} y={item.y} w={186} h={132} />
          <text x={item.x + 12} y={item.y + 22} fill="var(--wb-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
            {item.title}
          </text>
          <rect
            x={item.x + 12}
            y={item.y + 32}
            width="162"
            height="62"
            rx="3"
            fill="var(--wb-elevated)"
            stroke="var(--wb-hairline)"
          />
          <rect x={item.x + 26} y={item.y + 48} width="104" height="24" rx="3" fill="var(--wb-accent)" fillOpacity="0.18" stroke="var(--wb-accent)" />
          <Pill x={item.x + 12} y={item.y + 102} w={76} label={item.badge} tone="pass" />
        </g>
      ))}

      <Panel x={414} y={106} w={210} h={274} />
      <text x="428" y="132" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        WCAG 명도 대비 점검
      </text>
      <rect x="428" y="146" width="182" height="68" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="444" y="176" fill="var(--wb-muted)" fontSize="14" fontWeight="700" fontFamily="var(--font-sans)">
        지금 결제하기
      </text>
      <text x="444" y="198" fill="var(--wb-fail)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">
        3.12 : 1 (AA FAIL)
      </text>

      <rect x="428" y="226" width="182" height="68" rx="3" fill="var(--wb-pass)" fillOpacity="0.1" stroke="var(--wb-pass)" strokeOpacity="0.45" />
      <text x="444" y="256" fill="var(--wb-ink)" fontSize="14" fontWeight="700" fontFamily="var(--font-sans)">
        지금 결제하기 (권고)
      </text>
      <text x="444" y="278" fill="var(--wb-pass)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">
        7.56 : 1 (AAA PASS)
      </text>

      <text x="428" y="324" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        썸네일 URL 토큰 만료 방지 및
      </text>
      <text x="428" y="342" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        이슈별 정밀 크롭 증거 유지
      </text>
    </ScreenFrame>
  );
}

function renderSwasPdf() {
  const states = [
    { label: "READY", tone: "default" as Tone },
    { label: "QUEUED", tone: "accent" as Tone },
    { label: "RENDERING", tone: "warn" as Tone },
    { label: "SENT", tone: "pass" as Tone },
  ];
  const logs = [
    { id: "pdf-904", report: "연간 웹 접근성 요약서", state: "SENT", note: "1회 전송 완료" },
    { id: "pdf-903", report: "연간 웹 접근성 요약서", state: "BLOCKED", note: "재시도 중복 차단" },
    { id: "pdf-902", report: "결제 퍼널 상세 리포트", state: "SENT", note: "건별 기록 저장" },
  ];

  return (
    <ScreenFrame url="swas.internal/pdf/dispatch-log" badge="IDEMPOTENT" tone="pass">
      <Panel x={16} y={46} w={608} h={112} />
      <text x="30" y="70" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        PDF 비동기 발행 상태 전이 제한
      </text>
      <Pill x={494} y={54} w={116} label="중복 재시도 차단" tone="fail" />

      {states.map((st, idx) => {
        const bx = 30 + idx * 150;
        return (
          <g key={st.label}>
            <rect
              x={bx}
              y={88}
              width="122"
              height="38"
              rx="4"
              fill={toneColor(st.tone)}
              fillOpacity="0.14"
              stroke={toneColor(st.tone)}
            />
            <text
              x={bx + 61}
              y={111}
              textAnchor="middle"
              fill={toneColor(st.tone)}
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              {st.label}
            </text>
            {idx < states.length - 1 && (
              <text x={bx + 132} y={111} fill="var(--wb-muted)" fontSize="14" fontFamily="var(--font-mono)">
                →
              </text>
            )}
          </g>
        );
      })}
      <text x="30" y="146" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        SENT 상태에서 동일 요청 재전입 시 상태 전이 가드로 중복 발행 차단
      </text>

      <Panel x={16} y={170} w={608} h={214} />
      <text x="30" y="196" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        건별 PDF 전송 이력
      </text>
      {logs.map((log, idx) => {
        const ly = 212 + idx * 54;
        const blocked = log.state === "BLOCKED";
        return (
          <g key={log.id}>
            <rect x="30" y={ly} width="580" height="44" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
            <text x="44" y={ly + 26} fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-mono)">
              {log.id}
            </text>
            <text x="126" y={ly + 26} fill="var(--wb-ink)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">
              {log.report}
            </text>
            <text x="394" y={ly + 26} fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
              {log.note}
            </text>
            <Pill x={524} y={ly + 12} w={74} label={log.state} tone={blocked ? "fail" : "pass"} />
          </g>
        );
      })}
    </ScreenFrame>
  );
}

function renderKnitlogPdf() {
  const pages = [
    { id: "P1 · 문서 표지", dirty: false },
    { id: "P2 · 핵심 요약", dirty: true },
    { id: "P3 · 개선 내역", dirty: false },
    { id: "P4 · 부록 참고", dirty: false },
  ];

  return (
    <ScreenFrame url="knitlog.ai/references/file-drive" badge="DIRTY TRACKER" tone="accent">
      <Panel x={16} y={46} w={122} h={338} />
      <text x="28" y="72" fill="var(--wb-accent)" fontSize="14" fontWeight="700" fontFamily="var(--font-sans)">
        Knitlog
      </text>
      <text x="28" y="98" fill="var(--wb-muted)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">
        Chat
      </text>
      <text x="28" y="118" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">Dashboard</text>
      <text x="28" y="138" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">Playground</text>
      <text x="28" y="158" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">Prompt</text>

      <text x="28" y="190" fill="var(--wb-muted)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">
        References
      </text>
      <text x="28" y="210" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">Board</text>
      <rect x="22" y="220" width="110" height="24" rx="3" fill="var(--wb-accent)" fillOpacity="0.16" stroke="var(--wb-accent)" strokeOpacity="0.5" />
      <text x="28" y="236" fill="var(--wb-accent)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">File Drive</text>
      <text x="28" y="260" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">Email RAG</text>

      <text x="28" y="294" fill="var(--wb-muted)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">
        Admin
      </text>
      <text x="28" y="314" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">Members</text>
      <text x="28" y="334" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">Plan</text>

      <Panel x={148} y={46} w={314} h={338} />
      <text x="162" y="70" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        File Drive · PDF 편집
      </text>
      <Pill x={356} y={55} w={94} h={22} label="변경 저장 (1/4)" tone="accent" />

      {["P1", "P2 · 수정", "P3", "P4"].map((tab, idx) => {
        const tx = 162 + idx * 72;
        const active = idx === 1;
        return (
          <g key={tab}>
            <rect
              x={tx}
              y="88"
              width="66"
              height="24"
              rx="3"
              fill={active ? "var(--wb-accent)" : "var(--wb-elevated)"}
              fillOpacity={active ? 0.16 : 1}
              stroke={active ? "var(--wb-accent)" : "var(--wb-hairline)"}
            />
            <text
              x={tx + 33}
              y="104"
              textAnchor="middle"
              fill={active ? "var(--wb-accent)" : "var(--wb-muted)"}
              fontSize="10"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              {tab}
            </text>
          </g>
        );
      })}

      <rect x="162" y="124" width="286" height="174" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="174" y="152" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">
        월간 자동 응답률 84.2%, 평균 처리 시간
      </text>
      <rect x="172" y="166" width="262" height="26" rx="2" fill="var(--wb-accent)" fillOpacity="0.16" />
      <text x="176" y="183" fill="var(--wb-accent)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
        3분 12초 → 2분 40초로 응답 속도 개선
      </text>
      <text x="174" y="216" fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-sans)">
        Vue watch/computed 기반 원본 스냅샷 비교
      </text>
      <text x="174" y="236" fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-sans)">
        TanStack Query 캐싱으로 중복 호출 제거
      </text>

      <rect x="162" y="308" width="286" height="62" rx="3" fill="var(--wb-pass)" fillOpacity="0.1" stroke="var(--wb-pass)" strokeOpacity="0.45" />
      <text x="174" y="330" fill="var(--wb-pass)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">
        원복 검증 동작
      </text>
      <text x="174" y="352" fill="var(--wb-ink)" fontSize="10.5" fontFamily="var(--font-sans)">
        모든 페이지가 원본과 같으면 저장 즉시 비활성화
      </text>

      <Panel x={472} y={46} w={152} h={338} />
      <text x="484" y="70" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        참조 데이터 비교
      </text>
      {pages.map((p, idx) => {
        const py = 88 + idx * 58;
        return (
          <g key={p.id}>
            <rect
              x="484"
              y={py}
              width="128"
              height="48"
              rx="3"
              fill={p.dirty ? "var(--wb-accent)" : "var(--wb-elevated)"}
              fillOpacity={p.dirty ? 0.14 : 1}
              stroke={p.dirty ? "var(--wb-accent)" : "var(--wb-hairline)"}
            />
            <text x="494" y={py + 19} fill="var(--wb-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
              {p.id}
            </text>
            <text x="494" y={py + 37} fill={p.dirty ? "var(--wb-accent)" : "var(--wb-pass)"} fontSize="10" fontFamily="var(--font-mono)">
              {p.dirty ? "Dirty (1건)" : "Clean · 일치"}
            </text>
          </g>
        );
      })}
      <Pill x={484} y={336} w={128} h={28} label="원복 시 즉시 비활성" tone="pass" />
    </ScreenFrame>
  );
}

function renderKnitlogCid() {
  return (
    <ScreenFrame url="knitlog.ai/references/email-rag" badge="EMAIL RAG · CID" tone="pass">
      <Panel x={16} y={46} w={116} h={338} />
      <text x="28" y="72" fill="var(--wb-accent)" fontSize="14" fontWeight="700" fontFamily="var(--font-sans)">
        Knitlog
      </text>
      <text x="28" y="98" fill="var(--wb-muted)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">Chat</text>
      <text x="28" y="118" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">Dashboard</text>
      <text x="28" y="138" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">Playground</text>
      <text x="28" y="170" fill="var(--wb-muted)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">References</text>
      <text x="28" y="190" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">Board</text>
      <text x="28" y="210" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">File Drive</text>
      <rect x="22" y="220" width="104" height="24" rx="3" fill="var(--wb-pass)" fillOpacity="0.16" stroke="var(--wb-pass)" strokeOpacity="0.5" />
      <text x="28" y="236" fill="var(--wb-pass)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">Email RAG</text>

      <Panel x={142} y={46} w={482} h={338} />

      <Panel x={154} y={58} w={140} h={124} tone="fail" />
      <text x="164" y="82" fill="var(--wb-fail)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">
        1. Before Base64
      </text>
      <text x="164" y="106" fill="var(--wb-ink)" fontSize="10" fontFamily="var(--font-mono)">
        data:image/png
      </text>
      <text x="164" y="126" fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-sans)">
        4.8 MB 본문 비대화
      </text>
      <Pill x={162} y={146} w={124} label="토큰 과소비·엑박" tone="fail" />

      <text x="298" y="122" fill="var(--wb-muted)" fontSize="14" fontFamily="var(--font-mono)">→</text>

      <Panel x={313} y={58} w={140} h={124} />
      <text x="323" y="82" fill="var(--wb-ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">
        2. S3 업로드 치환
      </text>
      <text x="323" y="106" fill="var(--wb-ink)" fontSize="10" fontFamily="var(--font-sans)">
        추출 → S3 저장
      </text>
      <text x="323" y="126" fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-sans)">
        FormData 20MB 지원
      </text>
      <Pill x={321} y={146} w={124} label="MIME 멀티파트" tone="accent" />

      <text x="457" y="122" fill="var(--wb-pass)" fontSize="14" fontFamily="var(--font-mono)">→</text>

      <Panel x={472} y={58} w={140} h={124} tone="pass" />
      <text x="482" y="82" fill="var(--wb-pass)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">
        3. After CID 참조
      </text>
      <text x="482" y="106" fill="var(--wb-pass)" fontSize="10" fontFamily="var(--font-mono)">
        src=&quot;cid:img-01&quot;
      </text>
      <text x="482" y="126" fill="var(--wb-ink)" fontSize="10" fontFamily="var(--font-sans)">
        HTML 18 KB 경량화
      </text>
      <Pill x={480} y={146} w={124} label="메일 정상 표시" tone="pass" />

      <text x="156" y="210" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        수신 메일 클라이언트 렌더링 · Email RAG 결과
      </text>
      <rect x="154" y="222" width="458" height="148" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="170" y="246" fill="var(--wb-ink)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">
        제목: [Knitlog] 주간 VOC 인사이트 리포트
      </text>
      <rect x="170" y="262" width="176" height="90" rx="3" fill="var(--wb-pass)" fillOpacity="0.12" stroke="var(--wb-pass)" strokeOpacity="0.5" />
      <text x="258" y="302" textAnchor="middle" fill="var(--wb-pass)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
        cid:img-01
      </text>
      <text x="258" y="322" textAnchor="middle" fill="var(--wb-pass)" fontSize="10" fontFamily="var(--font-sans)">
        인라인 이미지 정상 로드
      </text>
      <text x="362" y="284" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">
        · 클라이언트 엑박 및 토큰 낭비 해소
      </text>
      <text x="362" y="308" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">
        · 20MB 대용량 첨부 전송 안정화
      </text>
      <text x="362" y="332" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        · S3/CID 매핑 파이프라인 적용 완료
      </text>
    </ScreenFrame>
  );
}

function renderKnitlogBundle() {
  const bars = [
    { label: "초기 번들", before: "632KB", after: "264KB", pct: 42 },
    { label: "빌드 시간", before: "86.5초", after: "28.6초", pct: 33 },
    { label: "초기화", before: "162.2초", after: "63.4초", pct: 39 },
    { label: "메인 CSS", before: "100%", after: "74%", pct: 74 },
  ];

  return (
    <ScreenFrame url="knitlog.internal/vite-chunks" badge="BUNDLE -58.2%" tone="pass">
      <Panel x={16} y={46} w={194} h={84} tone="pass" />
      <text x="30" y="70" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">초기 번들 감소</text>
      <text x="30" y="106" fill="var(--wb-pass)" fontSize="22" fontWeight="700" fontFamily="var(--font-mono)">-58.2%</text>

      <Panel x={222} y={46} w={196} h={84} tone="pass" />
      <text x="236" y="70" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">빌드 시간 단축</text>
      <text x="236" y="106" fill="var(--wb-pass)" fontSize="22" fontWeight="700" fontFamily="var(--font-mono)">-67.0%</text>

      <Panel x={430} y={46} w={194} h={84} tone="pass" />
      <text x="444" y="70" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">초기화 시간 (PNPM)</text>
      <text x="444" y="106" fill="var(--wb-pass)" fontSize="22" fontWeight="700" fontFamily="var(--font-mono)">-61.0%</text>

      <Panel x={16} y={142} w={346} h={242} />
      <text x="30" y="166" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        성능 최적화 전/후 실측
      </text>
      {bars.map((bar, idx) => {
        const by = 186 + idx * 48;
        return (
          <g key={bar.label}>
            <text x="30" y={by + 12} fill="var(--wb-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
              {bar.label}
            </text>
            <text x="346" y={by + 12} textAnchor="end" fill="var(--wb-pass)" fontSize="11" fontFamily="var(--font-mono)">
              {bar.before} → {bar.after}
            </text>
            <rect x="30" y={by + 20} width="316" height="10" rx="2" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
            <rect x="30" y={by + 20} width={Math.round((316 * bar.pct) / 100)} height="10" rx="2" fill="var(--wb-pass)" fillOpacity="0.75" />
          </g>
        );
      })}

      <Panel x={374} y={142} w={250} h={242} />
      <text x="388" y="166" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        Vite manualChunks 분리
      </text>
      <rect x="388" y="182" width="222" height="58" rx="3" fill="var(--wb-pass)" fillOpacity="0.14" stroke="var(--wb-pass)" strokeOpacity="0.5" />
      <text x="398" y="206" fill="var(--wb-pass)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">core-entry (264KB)</text>
      <text x="398" y="226" fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-sans)">초기 라우트만 즉시 로드</text>

      <rect x="388" y="250" width="222" height="54" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="398" y="274" fill="var(--wb-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">ckeditor-chunk (lazy)</text>
      <text x="398" y="292" fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-sans)">편집 화면 진입 시 분리 로드</text>

      <rect x="388" y="314" width="222" height="54" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="398" y="338" fill="var(--wb-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">echarts-chunk (lazy)</text>
      <text x="398" y="356" fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-sans)">대시보드 진입 시 분리 로드</text>
    </ScreenFrame>
  );
}

function renderHeatmapLive() {
  const heatScale = [
    "#f06449",
    "#ef7a4b",
    "#ed9452",
    "#e8b960",
    "#c4c96b",
    "#86c885",
    "#6ec498",
    "#50b8b8",
    "#419ed4",
    "#38bdf8",
  ];
  const squares = [
    { x: 244, y: 218 },
    { x: 282, y: 224 },
    { x: 320, y: 220 },
    { x: 432, y: 226 },
  ];
  const pluses = [
    { x: 116, y: 226 },
    { x: 268, y: 226 },
    { x: 446, y: 226 },
  ];
  const miniBars = [8, 12, 10, 15, 13, 18, 14, 20, 17, 22, 19, 25];

  return (
    <ScreenFrame url="beusable.net/ko/uxheatmap" badge="LIVE HEATMAP" tone="pass">
      <Panel x={16} y={46} w={574} h={250} />
      <rect x="28" y="56" width="550" height="32" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="40" y="76" fill="var(--wb-accent)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        Beusable
      </text>
      <text x="128" y="76" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        Why Beusable   ·   Features   ·   Pricing   ·   Dashboard
      </text>
      <Pill x={486} y={62} w={82} h={20} label="1 · 335 Clicks" tone="pass" />

      <text x="303" y="136" textAnchor="middle" fill="var(--wb-ink)" fontSize="18" fontWeight="700" fontFamily="var(--font-sans)">
        Live UX with Beusable
      </text>
      <text x="303" y="158" textAnchor="middle" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        ClickOverlay 2패스 렌더링 · rAF 배치 처리 · selector cache
      </text>

      <rect x="52" y="206" width="128" height="40" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="116" y="230" textAnchor="middle" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">주요 기능 보기</text>

      <rect
        x="196"
        y="206"
        width="180"
        height="40"
        rx="3"
        fill="var(--wb-accent)"
        fillOpacity="0.16"
        stroke="var(--wb-accent)"
        strokeDasharray="4 3"
      />
      <text x="286" y="230" textAnchor="middle" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        14일 무료 사용 →
      </text>
      <Pill x={286} y={182} w={82} label="12 · 17 Clicks" tone="accent" />

      <rect x="392" y="206" width="142" height="40" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="463" y="230" textAnchor="middle" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">도입 문의하기</text>

      {squares.map((sq, i) => (
        <rect
          key={i}
          x={sq.x - 8}
          y={sq.y - 8}
          width="16"
          height="16"
          fill="var(--wb-accent)"
          fillOpacity="0.34"
        />
      ))}

      {pluses.map((pl, i) => (
        <g key={i}>
          <line x1={pl.x} y1={pl.y - 8} x2={pl.x} y2={pl.y + 8} stroke="var(--wb-warn)" strokeWidth="2.6" strokeLinecap="round" />
          <line x1={pl.x - 8} y1={pl.y} x2={pl.x + 8} y2={pl.y} stroke="var(--wb-warn)" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}

      <Panel x={598} y={46} w={26} h={250} />
      <text x="611" y="62" textAnchor="middle" fill="var(--wb-ink)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">H</text>
      {heatScale.map((hex, i) => (
        <rect key={hex} x="604" y={70 + i * 20} width="14" height="20" fill={hex} fillOpacity="0.88" />
      ))}
      <text x="611" y="286" textAnchor="middle" fill="var(--wb-muted)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">C</text>

      <Panel x={16} y={308} w={608} h={76} />
      <text x="30" y="330" fill="var(--wb-accent)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        Live Heatmap
      </text>
      <text x="132" y="330" fill="var(--wb-muted)" fontSize="10.5" fontFamily="var(--font-mono)">
        PC 94% · Tablet 0.3% · Mobile 5.8%
      </text>
      {miniBars.map((h, i) => (
        <rect
          key={i}
          x={436 + i * 7}
          y={336 - h}
          width="5"
          height={h}
          rx="1"
          fill={i === miniBars.length - 1 ? "var(--wb-accent)" : "var(--wb-muted)"}
          fillOpacity={i === miniBars.length - 1 ? 0.95 : 0.45}
        />
      ))}
      <Pill x={528} y={314} w={84} h={22} label="60 fps · rAF" tone="pass" />

      <line x1="28" y1="344" x2="612" y2="344" stroke="var(--wb-hairline)" />

      <rect x="30" y="352" width="96" height="22" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="78" y="367" textAnchor="middle" fill="var(--wb-ink)" fontSize="10" fontFamily="var(--font-sans)">유입경로: ALL</text>
      <text x="140" y="367" fill="var(--wb-muted)" fontSize="10.5" fontFamily="var(--font-sans)">
        ☑ 신규  ☑ 재방문
      </text>
      <Pill x={256} y={352} w={54} h={22} label="클릭" tone="accent" />
      <Pill x={316} y={352} w={54} h={22} label="무브" tone="default" />
      <Pill x={376} y={352} w={60} h={22} label="스크롤" tone="default" />
      <text x="610" y="367" textAnchor="end" fill="var(--wb-muted)" fontSize="10.5" fontFamily="var(--font-mono)">
        분석 표본 1,109 PV
      </text>
    </ScreenFrame>
  );
}

function renderHeatmapGroup() {
  const metricRows = [
    { label: "Click Rate", val: "38.4%", accent: true },
    { label: "Click PV Rate", val: "32.1%", accent: false },
    { label: "Hover → Click", val: "56.7%", accent: false },
    { label: "Hover > Click", val: "1.6 sec", accent: false },
  ];

  return (
    <ScreenFrame url="beusable.net/dream/grouping" badge="8PX DRAG SNAP" tone="accent">
      <Panel x={16} y={46} w={366} h={338} />
      <text x="32" y="72" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        8px 드래그 → 단일 그룹 박스 스냅
      </text>

      <rect
        x="32"
        y="98"
        width="334"
        height="84"
        rx="3"
        fill="var(--wb-accent)"
        fillOpacity="0.08"
        stroke="var(--wb-accent)"
        strokeDasharray="5 3"
        strokeWidth="1.5"
      />
      <rect x="32" y="82" width="76" height="18" rx="2" fill="var(--wb-panel)" stroke="var(--wb-accent)" strokeOpacity="0.6" />
      <text x="70" y="95" textAnchor="middle" fill="var(--wb-accent)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
        Group (2)
      </text>

      <rect x="44" y="114" width="146" height="48" rx="3" fill="var(--wb-accent)" fillOpacity="0.16" stroke="var(--wb-accent)" />
      <text x="117" y="142" textAnchor="middle" fill="var(--wb-ink)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">CTA · 지금 구매</text>
      <Pill x={120} y={102} w={62} h={18} label="1 · 642" tone="pass" />

      <rect x="206" y="114" width="146" height="48" rx="3" fill="var(--wb-accent)" fillOpacity="0.16" stroke="var(--wb-accent)" />
      <text x="279" y="142" textAnchor="middle" fill="var(--wb-ink)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">장바구니 담기</text>
      <Pill x={282} y={102} w={62} h={18} label="2 · 384" tone="pass" />

      <rect x="44" y="206" width="108" height="38" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="98" y="229" textAnchor="middle" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">상세 스펙</text>

      <rect x="166" y="206" width="132" height="38" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="232" y="229" textAnchor="middle" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">구매 후기 (412)</text>

      <rect x="32" y="268" width="334" height="98" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="46" y="294" fill="var(--wb-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
        · 빈 공간 8px 이상 드래그로 겹친 버튼 자동 선택
      </text>
      <text x="46" y="318" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        · 선택된 버튼 클릭 시 ✕ 제외 및 외곽 박스 재계산
      </text>
      <text x="46" y="342" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        · 5종 그룹 지표 및 추세선 즉시 합산 반영
      </text>

      <Panel x={394} y={46} w={230} h={338} />
      <text x="410" y="72" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        Group (2) · 1,026 Clicks
      </text>
      <line x1="410" y1="84" x2="608" y2="84" stroke="var(--wb-hairline)" />

      {metricRows.map((row, idx) => {
        const ry = 108 + idx * 28;
        return (
          <g key={row.label}>
            <text x="410" y={ry} fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
              {row.label}
            </text>
            <text
              x="608"
              y={ry}
              textAnchor="end"
              fill={row.accent ? "var(--wb-accent)" : "var(--wb-ink)"}
              fontSize="12"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              {row.val}
            </text>
          </g>
        );
      })}

      <rect x="410" y="218" width="198" height="148" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="422" y="238" fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-mono)">
        Clicks Trend (Daily)
      </text>
      <line x1="422" y1="276" x2="594" y2="276" stroke="var(--wb-hairline)" strokeOpacity="0.6" />
      <line x1="422" y1="312" x2="594" y2="312" stroke="var(--wb-hairline)" strokeOpacity="0.6" />
      <line x1="422" y1="340" x2="594" y2="340" stroke="var(--wb-hairline)" />
      <polyline
        fill="none"
        stroke="var(--wb-accent)"
        strokeWidth="2.2"
        strokeLinejoin="round"
        points="424,272 448,322 472,286 496,314 520,264 544,328 568,284 592,292"
      />
      <text x="424" y="357" fill="var(--wb-muted)" fontSize="9.5" fontFamily="var(--font-mono)">08-02</text>
      <text x="508" y="357" textAnchor="middle" fill="var(--wb-muted)" fontSize="9.5" fontFamily="var(--font-mono)">08-17</text>
      <text x="592" y="357" textAnchor="end" fill="var(--wb-muted)" fontSize="9.5" fontFamily="var(--font-mono)">08-27</text>
    </ScreenFrame>
  );
}

function renderHeatmapGuard() {
  const rows = [
    {
      title: "Safari SVG 렌더링 깨짐 대응",
      desc: "SVG 아이콘 왜곡 구간을 순수 CSS 레이아웃과 스타일로 대체",
      tag: "SAFARI FIXED",
      tone: "pass" as Tone,
    },
    {
      title: "Chrome 서드파티 쿠키 차단 대응",
      desc: "iframe 임베드 환경에서 SameSite=None; Secure 속성 일괄 적용",
      tag: "COOKIE POLICY",
      tone: "pass" as Tone,
    },
    {
      title: "정책 대상 계정 AI 메뉴·URL 접근 차단",
      desc: "PeekAI 배너·진입 경로 숨김 및 직접 URL 접근 시 차단 가드 적용",
      tag: "ACCESS GUARD",
      tone: "accent" as Tone,
    },
  ];

  return (
    <ScreenFrame url="beusable.net/compat-policy" badge="CROSS-BROWSER" tone="pass">
      {rows.map((row, idx) => {
        const ry = 48 + idx * 114;
        return (
          <g key={row.title}>
            <Panel x={16} y={ry} w={608} h={98} />
            <text x="34" y={ry + 36} fill="var(--wb-ink)" fontSize="14" fontWeight="700" fontFamily="var(--font-sans)">
              {row.title}
            </text>
            <text x="34" y={ry + 66} fill="var(--wb-muted)" fontSize="12" fontFamily="var(--font-sans)">
              {row.desc}
            </text>
            <Pill x={490} y={ry + 34} w={116} h={28} label={row.tag} tone={row.tone} />
          </g>
        );
      })}
    </ScreenFrame>
  );
}

function renderBeusableCharts() {
  return (
    <ScreenFrame url="beusable.net/ko/cxdata/report" badge="66개 업종 CX" tone="accent">
      <Panel x={16} y={46} w={608} h={44} />
      <text x="30" y="73" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        CX 트렌드 대시보드 · 업종 평균 비교
      </text>
      <Pill x={398} y={58} w={106} label="소분류: 이커머스" tone="default" />
      <Pill x={512} y={58} w={98} label="amCharts × 4" tone="pass" />

      <Panel x={16} y={102} w={298} h={136} />
      <text x="30" y="124" fill="var(--wb-ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">
        1. Treemap · 많이 본 페이지 유형
      </text>
      <rect x="30" y="134" width="144" height="88" rx="2" fill="var(--wb-accent)" fillOpacity="0.26" stroke="var(--wb-accent)" />
      <text x="40" y="156" fill="var(--wb-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">메인 페이지 42%</text>
      <rect x="180" y="134" width="118" height="42" rx="2" fill="var(--wb-pass)" fillOpacity="0.22" stroke="var(--wb-pass)" />
      <text x="190" y="159" fill="var(--wb-ink)" fontSize="10.5" fontFamily="var(--font-sans)">상품 상세 31%</text>
      <rect x="180" y="180" width="66" height="42" rx="2" fill="var(--wb-warn)" fillOpacity="0.22" stroke="var(--wb-warn)" />
      <text x="186" y="205" fill="var(--wb-ink)" fontSize="10" fontFamily="var(--font-sans)">결제 17%</text>
      <rect x="250" y="180" width="48" height="42" rx="2" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="256" y="205" fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-sans)">10%</text>

      <Panel x={326} y={102} w={298} h={136} />
      <text x="340" y="124" fill="var(--wb-ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">
        2. Heatmap · 평일 붐비는 시간
      </text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4, 5].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={340 + c * 44}
            y={136 + r * 20}
            width="38"
            height="15"
            rx="2"
            fill="var(--wb-accent)"
            fillOpacity={0.14 + ((r + c) % 4) * 0.21}
          />
        ))
      )}
      <text x="340" y="226" fill="var(--wb-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
        09h        12h        15h        18h        21h
      </text>

      <Panel x={16} y={250} w={298} h={136} />
      <text x="30" y="272" fill="var(--wb-ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">
        3. Pie · 신규 / 재방문 비율
      </text>
      <circle cx="92" cy="328" r="34" fill="none" stroke="var(--wb-elevated)" strokeWidth="14" />
      <circle cx="92" cy="328" r="34" fill="none" stroke="var(--wb-accent)" strokeWidth="14" strokeDasharray="132 214" />
      <circle cx="92" cy="328" r="34" fill="none" stroke="var(--wb-pass)" strokeWidth="14" strokeDasharray="82 214" strokeDashoffset="-132" />
      <text x="152" y="312" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">신규 방문 62%</text>
      <text x="152" y="334" fill="var(--wb-pass)" fontSize="11" fontFamily="var(--font-sans)">재방문 비율 38%</text>
      <text x="152" y="356" fill="var(--wb-muted)" fontSize="10.5" fontFamily="var(--font-mono)">세션당 4.2 Pages</text>

      <Panel x={326} y={250} w={298} h={136} />
      <text x="340" y="272" fill="var(--wb-ink)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">
        4. MPTI · 페이지 유형 분포
      </text>
      {[
        { label: "탐색형", pct: "72%", ratio: 0.72 },
        { label: "비교형", pct: "56%", ratio: 0.56 },
        { label: "전환형", pct: "44%", ratio: 0.44 },
      ].map((bar, idx) => (
        <g key={bar.label}>
          <text x="340" y={302 + idx * 30} fill="var(--wb-muted)" fontSize="10.5" fontFamily="var(--font-sans)">
            {bar.label}
          </text>
          <rect x="386" y={291 + idx * 30} width="184" height="15" rx="2" fill="var(--wb-elevated)" />
          <rect
            x="386"
            y={291 + idx * 30}
            width={Math.round(184 * bar.ratio)}
            height="15"
            rx="2"
            fill="var(--wb-accent)"
            fillOpacity={0.85 - idx * 0.18}
          />
          <text x="608" y={302 + idx * 30} textAnchor="end" fill="var(--wb-ink)" fontSize="10.5" fontFamily="var(--font-mono)">
            {bar.pct}
          </text>
        </g>
      ))}
    </ScreenFrame>
  );
}

function renderBeusableContact() {
  return (
    <ScreenFrame url="beusable.net/contact-us" badge="400 → 200 OK" tone="pass">
      <Panel x={16} y={46} w={352} h={338} />
      <text x="32" y="74" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        Contact Us 문의 폼
      </text>
      {[
        { label: "회사명 · 담당자", val: "포그리트 / 김서연" },
        { label: "이메일", val: "contact@example.com" },
        { label: "유입 유형 · 문의 내용", val: "엔터프라이즈 도입 상담" },
      ].map((field, idx) => {
        const fy = 94 + idx * 72;
        return (
          <g key={field.label}>
            <text x="32" y={fy} fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
              {field.label}
            </text>
            <rect x="32" y={fy + 10} width="320" height="36" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
            <text x="44" y={fy + 33} fill="var(--wb-ink)" fontSize="12" fontFamily="var(--font-sans)">
              {field.val}
            </text>
          </g>
        );
      })}
      <rect x="32" y="324" width="320" height="40" rx="3" fill="var(--wb-accent)" />
      <text x="192" y="349" textAnchor="middle" fill="var(--wb-accent-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        문의 접수하기
      </text>

      <Panel x={380} y={46} w={244} h={338} />
      <text x="396" y="74" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        요청 페이로드 진단 결과
      </text>
      <rect x="396" y="96" width="212" height="92" rx="3" fill="var(--wb-fail)" fillOpacity="0.1" stroke="var(--wb-fail)" strokeOpacity="0.45" />
      <text x="410" y="122" fill="var(--wb-fail)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">
        Before · 400 Bad Request
      </text>
      <text x="410" y="148" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        누락 필드·형식 불일치로
      </text>
      <text x="410" y="168" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        문의 접수 실패 반복
      </text>

      <rect x="396" y="206" width="212" height="158" rx="3" fill="var(--wb-pass)" fillOpacity="0.1" stroke="var(--wb-pass)" strokeOpacity="0.45" />
      <text x="410" y="232" fill="var(--wb-pass)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">
        After · 200 OK
      </text>
      <text x="410" y="258" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">
        페이로드 규격 및 에러 원인 수정
      </text>
      <text x="410" y="280" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">
        고객 문의 접수 경로 정상화
      </text>
    </ScreenFrame>
  );
}

function renderNialabsNft() {
  return (
    <ScreenFrame url="nuseum.io/marketplace/042" badge="IPFS + QR WALLET" tone="accent">
      <Panel x={16} y={46} w={252} h={338} />
      <rect x="32" y="64" width="220" height="194" rx="4" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <circle cx="142" cy="148" r="48" fill="var(--wb-accent)" fillOpacity="0.24" stroke="var(--wb-accent)" strokeWidth="2" />
      <polygon points="142,108 178,174 106,174" fill="var(--wb-pass)" fillOpacity="0.3" stroke="var(--wb-pass)" />
      <text x="32" y="286" fill="var(--wb-ink)" fontSize="14" fontWeight="700" fontFamily="var(--font-sans)">
        Nuseum Edition #042
      </text>
      <text x="32" y="310" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-mono)">
        IPFS: Qm9xK...7k2A
      </text>
      <Pill x={32} y={328} w={116} label="S3 + IPFS 저장 완료" tone="pass" />

      <Panel x={280} y={46} w={344} h={338} />
      <text x="296" y="74" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        NFT 판매 상태 · 기간별 분기
      </text>
      <Pill x={296} y={92} w={76} label="판매 진행중" tone="pass" />
      <Pill x={380} y={92} w={84} label="기간 만료 분기" tone="warn" />
      <Pill x={472} y={92} w={84} label="정산·발행 완료" tone="default" />

      <rect x="296" y="132" width="312" height="90" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="312" y="160" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        즉시 구매가 · Web3.js 트랜잭션
      </text>
      <text x="312" y="196" fill="var(--wb-ink)" fontSize="22" fontWeight="700" fontFamily="var(--font-mono)">
        1.25 ETH
      </text>

      <rect x="296" y="238" width="312" height="128" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <rect x="314" y="256" width="88" height="88" rx="3" fill="var(--wb-panel)" stroke="var(--wb-ink)" strokeOpacity="0.4" />
      <rect x="326" y="268" width="24" height="24" fill="var(--wb-ink)" fillOpacity="0.7" />
      <rect x="366" y="268" width="24" height="24" fill="var(--wb-ink)" fillOpacity="0.7" />
      <rect x="326" y="308" width="24" height="24" fill="var(--wb-ink)" fillOpacity="0.7" />
      <rect x="366" y="308" width="20" height="20" fill="var(--wb-accent)" />
      <text x="418" y="286" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        QR 지갑 연결 흐름
      </text>
      <text x="418" y="310" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        모바일 지갑 서명 및 인증 연동
      </text>
      <text x="418" y="330" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        Nuseum / ATO / 5M 사용자·관리자
      </text>
    </ScreenFrame>
  );
}

function renderNialabsAlert() {
  const events = [
    { time: "14:01", title: "신규 거래소 공시 · 마켓 A", status: "발송 완료", tone: "pass" as Tone },
    { time: "14:02", title: "신규 거래소 공시 · 마켓 A (재감지)", status: "중복 차단", tone: "warn" as Tone },
    { time: "14:03", title: "지갑 입출금 점검 공지", status: "발송 완료", tone: "pass" as Tone },
  ];

  return (
    <ScreenFrame url="kiss.internal/scheduler/monitor" badge="1분 스케줄러" tone="pass">
      <Panel x={16} y={46} w={608} h={56} />
      <text x="30" y="72" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        KISS · 거래소 공시 1분 스케줄러 &amp; 중복 알림 제어
      </text>
      <text x="30" y="90" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        Laravel + MySQL 백엔드 스케줄러로 공시 중복 발송 상태 제어
      </text>
      <Pill x={496} y={58} w={114} h={28} label="60s CRON ACTIVE" tone="pass" />

      <Panel x={16} y={114} w={608} h={184} />
      {events.map((ev, idx) => {
        const ey = 132 + idx * 52;
        return (
          <g key={`${ev.time}-${idx}`}>
            <rect x="30" y={ey} width="580" height="42" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
            <text x="44" y={ey + 25} fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-mono)">
              {ev.time}
            </text>
            <text x="104" y={ey + 25} fill="var(--wb-ink)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">
              {ev.title}
            </text>
            <Pill x={516} y={ey + 11} w={80} label={ev.status} tone={ev.tone} />
          </g>
        );
      })}

      <Panel x={16} y={310} w={608} h={74} />
      <text x="30" y="340" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        Cool SMS 본인 인증 &amp; 관리자 승인 연동
      </text>
      <text x="30" y="362" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        인증 번호 발급·만료 검증 후 공시 알림 구독 상태 전환
      </text>
      <Pill x={514} y={334} w={96} label="Cool SMS 연동" tone="pass" />
    </ScreenFrame>
  );
}

function renderWorklogCollect() {
  const sources = [
    { name: "Git 커밋 · Diff", count: "14 commits", tone: "pass" as Tone },
    { name: "작업 메모", count: "5 notes", tone: "default" as Tone },
    { name: "Claude Code 대화", count: "3 sessions", tone: "accent" as Tone },
    { name: "Codex · Antigravity", count: "4 sessions", tone: "accent" as Tone },
  ];

  return (
    <ScreenFrame url="weekly-worklog.local/collect" badge="AUTO SUMMARY" tone="accent">
      <Panel x={16} y={46} w={236} h={338} />
      <text x="30" y="72" fill="var(--wb-ink)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        수집 소스 (커밋 · 메모 · AI 대화)
      </text>
      {sources.map((src, idx) => {
        const sy = 90 + idx * 66;
        return (
          <g key={src.name}>
            <rect x="30" y={sy} width="208" height="54" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
            <text x="42" y={sy + 23} fill="var(--wb-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
              {src.name}
            </text>
            <text x="42" y={sy + 42} fill={toneColor(src.tone)} fontSize="10" fontFamily="var(--font-mono)">
              {src.count}
            </text>
          </g>
        );
      })}

      <Panel x={264} y={46} w={360} h={338} />
      <text x="280" y="72" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        일별 업무일지 자동 초안 (문제·해결 맥락 포함)
      </text>
      <rect x="280" y="92" width="328" height="84" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="294" y="116" fill="var(--wb-accent)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">
        1. 작업 배경 (AI 대화·메모에서 추출)
      </text>
      <text x="294" y="140" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">
        커밋 외 중간 트러블슈팅 맥락을 함께 수집해 누락 방지
      </text>

      <rect x="280" y="188" width="328" height="84" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="294" y="212" fill="var(--wb-pass)" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)">
        2. 주간 요약 · 이력서 초안 동시 생성
      </text>
      <text x="294" y="236" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">
        React · Node 모노레포 파이프라인에서 OpenAI API로 구조화
      </text>

      <rect x="280" y="284" width="328" height="82" rx="3" fill="var(--wb-pass)" fillOpacity="0.1" stroke="var(--wb-pass)" strokeOpacity="0.4" />
      <text x="294" y="314" fill="var(--wb-pass)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        근거 추적 연결 완료
      </text>
      <text x="294" y="338" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">
        생성된 요약 항목마다 원본 커밋·대화 출처 보존
      </text>
    </ScreenFrame>
  );
}

function renderWorklogNotion() {
  return (
    <ScreenFrame url="weekly-worklog.local/notion-sync" badge="SELECTIVE SYNC" tone="pass">
      <Panel x={16} y={46} w={608} h={44} />
      <text x="30" y="73" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        Notion 기존 기록 비교 &amp; 선택 반영
      </text>
      <Pill x={498} y={58} w={112} label="Notion API 연동" tone="pass" />

      <Panel x={16} y={102} w={296} h={220} />
      <text x="30" y="128" fill="var(--wb-muted)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        기존 Notion 페이지 기록
      </text>
      <rect x="30" y="144" width="268" height="48" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="42" y="172" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">· 히트맵 rAF 배치 렌더링 개선</text>
      <rect x="30" y="204" width="268" height="48" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="42" y="232" fill="var(--wb-muted)" fontSize="11" fontFamily="var(--font-sans)">· (수동 요약 대기 항목 없음)</text>

      <Panel x={328} y={102} w={296} h={220} tone="pass" />
      <text x="342" y="128" fill="var(--wb-pass)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        생성된 주간 요약 초안 (선택 반영)
      </text>
      {[
        { text: "✓ 포인터 이동 샘플링·클릭 2패스 보강", checked: true },
        { text: "✓ Axium DOM 순서 뷰 단위 테스트", checked: true },
        { text: "☐ 내부 리팩토링 메모 (보류)", checked: false },
      ].map((item, idx) => {
        const iy = 144 + idx * 54;
        return (
          <g key={item.text}>
            <rect
              x="342"
              y={iy}
              width="268"
              height="44"
              rx="3"
              fill={item.checked ? "var(--wb-pass)" : "var(--wb-elevated)"}
              fillOpacity={item.checked ? 0.12 : 1}
              stroke={item.checked ? "var(--wb-pass)" : "var(--wb-hairline)"}
            />
            <text x="354" y={iy + 26} fill={item.checked ? "var(--wb-ink)" : "var(--wb-muted)"} fontSize="11" fontFamily="var(--font-sans)">
              {item.text}
            </text>
          </g>
        );
      })}

      <Panel x={16} y={334} w={608} h={50} />
      <text x="30" y="364" fill="var(--wb-ink)" fontSize="12" fontFamily="var(--font-sans)">
        기존 기록과 중복되는 항목은 자동 제외하고 2건 선택됨
      </text>
      <Pill x={464} y={346} w={146} h={26} label="선택 항목 Notion 반영" tone="accent" />
    </ScreenFrame>
  );
}

function renderWorklogResume() {
  return (
    <ScreenFrame url="weekly-worklog.local/resume-guard" badge="STRYKER PASS" tone="pass">
      <Panel x={16} y={46} w={364} h={338} />
      <text x="32" y="72" fill="var(--wb-ink)" fontSize="13" fontWeight="700" fontFamily="var(--font-sans)">
        이력서 요약 초안 &amp; 근거 확인
      </text>
      {[
        "· rAF 배치·캐시로 ScriptDuration 17.1% 단축",
        "· SHA-256 정규화 해시 기반 검수 판정 잠금",
        "· Base64 → S3/CID 이메일 이미지 파이프라인 구축",
      ].map((line, idx) => {
        const ly = 96 + idx * 88;
        return (
          <g key={line}>
            <rect x="32" y={ly} width="332" height="74" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
            <text x="44" y={ly + 28} fill="var(--wb-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
              {line}
            </text>
            <Pill x={44} y={ly + 42} w={106} label="근거 검증 통과 ✓" tone="pass" />
          </g>
        );
      })}

      <Panel x={392} y={46} w={232} h={338} tone="pass" />
      <text x="408" y="74" fill="var(--wb-pass)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        초안 보존 안전 가드
      </text>
      <rect x="408" y="92" width="200" height="118" rx="3" fill="var(--wb-elevated)" stroke="var(--wb-hairline)" />
      <text x="420" y="120" fill="var(--wb-ink)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">
        근거 검증 실패 · 시간 초과 시
      </text>
      <text x="420" y="144" fill="var(--wb-pass)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        기존 초안 덮어쓰기 차단
      </text>
      <text x="420" y="170" fill="var(--wb-muted)" fontSize="10" fontFamily="var(--font-sans)">
        이전 검증된 이력서 문장 보존
      </text>

      <rect x="408" y="226" width="200" height="140" rx="3" fill="var(--wb-pass)" fillOpacity="0.1" stroke="var(--wb-pass)" strokeOpacity="0.45" />
      <text x="420" y="256" fill="var(--wb-pass)" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)">
        테스트 검증 구성
      </text>
      <text x="420" y="284" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">· 단위 테스트 (Unit)</text>
      <text x="420" y="308" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">· UI 인터랙션 테스트</text>
      <text x="420" y="332" fill="var(--wb-ink)" fontSize="11" fontFamily="var(--font-sans)">· Stryker 뮤테이션 테스트</text>
    </ScreenFrame>
  );
}

const SCREEN_RENDERERS: Record<ProjectScreenId, () => React.ReactNode> = {
  "axium-review": renderAxiumReview,
  "axium-lock": renderAxiumLock,
  "axium-batch": renderAxiumBatch,
  "swas-summary": renderSwasSummary,
  "swas-evidence": renderSwasEvidence,
  "swas-pdf": renderSwasPdf,
  "knitlog-pdf": renderKnitlogPdf,
  "knitlog-cid": renderKnitlogCid,
  "knitlog-bundle": renderKnitlogBundle,
  "heatmap-live": renderHeatmapLive,
  "heatmap-group": renderHeatmapGroup,
  "heatmap-guard": renderHeatmapGuard,
  "beusable-charts": renderBeusableCharts,
  "beusable-contact": renderBeusableContact,
  "beusable-table": renderBeusableCharts,
  "nialabs-nft": renderNialabsNft,
  "nialabs-alert": renderNialabsAlert,
  "worklog-collect": renderWorklogCollect,
  "worklog-notion": renderWorklogNotion,
  "worklog-resume": renderWorklogResume,
};

export function ProjectScreenPreview({
  screenId,
  title,
  imageSrc,
  imageFit = "cover",
  sizes = "(max-width: 768px) 100vw, 680px",
}: {
  screenId: ProjectScreenId;
  title: string;
  imageSrc?: string;
  imageFit?: "cover" | "contain";
  sizes?: string;
}) {
  if (imageSrc) {
    const isContain = imageFit === "contain";
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden select-none ${
          isContain ? "bg-[#f5f6f8]" : "bg-[var(--wb-elevated)]"
        }`}
      >
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes={sizes}
          className={
            isContain ? "object-contain p-1.5" : "object-cover object-top"
          }
        />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label={title}
      className="block h-auto w-full select-none"
    >
      {SCREEN_RENDERERS[screenId]()}
    </svg>
  );
}
