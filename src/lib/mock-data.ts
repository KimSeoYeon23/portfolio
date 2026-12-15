import type { DocumentPage } from "@/lib/dirty-tracker";

export type CaseStudyMetric = {
  label: string;
  value: string;
};

export type ArchiveProjectId =
  | "a11y-service"
  | "swas"
  | "knitlog"
  | "heatmap"
  | "beusable-home"
  | "nialabs"
  | "weekly-worklog";

export type ProjectScreenId =
  | "a11y-review"
  | "a11y-lock"
  | "a11y-batch"
  | "swas-summary"
  | "swas-evidence"
  | "swas-pdf"
  | "knitlog-pdf"
  | "knitlog-cid"
  | "knitlog-bundle"
  | "heatmap-live"
  | "heatmap-group"
  | "heatmap-guard"
  | "beusable-charts"
  | "beusable-contact"
  | "beusable-table"
  | "nialabs-nft"
  | "nialabs-alert"
  | "worklog-collect"
  | "worklog-notion"
  | "worklog-resume";

export type ScreenSourceKind = "public-service" | "local-app" | "virtual-mock";

export type ScreenSourceDisclosure = {
  isSample: boolean;
  badgeLabel: string;
  cardBadgeLabel: string | null;
  shortTag: string | null;
  description: string;
};

export const getScreenSourceMeta = (
  sourceKind?: ScreenSourceKind
): ScreenSourceDisclosure => {
  if (sourceKind === "public-service") {
    return {
      isSample: false,
      badgeLabel: "실서비스 화면",
      cardBadgeLabel: null,
      shortTag: null,
      description:
        "공개 서비스(뷰저블 · 니트로그)에 운영 중인 실제 화면 캡처입니다.",
    };
  }

  if (sourceKind === "local-app") {
    return {
      isSample: false,
      badgeLabel: "로컬 실행 화면",
      cardBadgeLabel: null,
      shortTag: null,
      description:
        "로컬 실행 환경에서 민감 경로·토큰·비공개 저장소를 제외하고 직접 캡처한 화면입니다.",
    };
  }

  return {
    isSample: true,
    badgeLabel: "직접 제작한 UI 샘플",
    cardBadgeLabel: "직접 제작 샘플",
    shortTag: "제작 샘플",
    description:
      "비공개·고객사 화면 대신 실제 구현 구조와 UI를 참고해 가상 데이터로 직접 제작한 샘플입니다.",
  };
};

export type ProjectScreenMeta = {
  id: ProjectScreenId;
  title: string;
  caption: string;
  imageSrc?: string;
  imageFit?: "cover" | "contain";
  sourceKind?: ScreenSourceKind;
};

export type ArchiveProject = {
  id: ArchiveProjectId;
  category: "company" | "personal";
  companyLabel: string;
  name: string;
  summary: string;
  period: string;
  stack: string;
  highlights: [string, string];
  // 무대 데모 위 지표 3칸. 데모가 있는 프로젝트만 쓴다.
  metrics?: CaseStudyMetric[];
  problem: string;
  solution: string;
  result: string;
  screens: ProjectScreenMeta[];
  liveDemoAnchor?: "#demo-heatmap" | "#demo-a11y";
  serviceUrl?: string;
  githubUrl?: string;
};

export const HERO_METRICS: CaseStudyMetric[] = [
  { label: "초기 번들 감소", value: "632→264KB (-58.2%)" },
  { label: "AI 처리 시간", value: "232.47→52.18초" },
  { label: "경량 모델 비용", value: "-88.9% ($0.1575→$0.0174)" },
  { label: "히트맵 ScriptDuration", value: "-17.1% 실측" },
];

export const INITIAL_KNITLOG_PAGES: DocumentPage[] = [
  {
    id: "page-1",
    pageNumber: 1,
    title: "P1 · 문서 표지",
    content:
      "2026년 4분기 고객 VOC 분석 보고서입니다. 멀티 페이지 PDF 편집 후 변경된 페이지만 정확히 저장되는지 확인합니다.",
  },
  {
    id: "page-2",
    pageNumber: 2,
    title: "P2 · 핵심 지표 요약",
    content:
      "월간 자동 응답률 84.2%, 평균 처리 시간 3분 12초로 전 분기 대비 응답 속도가 개선되었습니다.",
  },
  {
    id: "page-3",
    pageNumber: 3,
    title: "P3 · 주요 개선 내역",
    content:
      "이메일 첨부 이미지 파이프라인을 S3/CID로 전환해 대용량 첨부 전송 오류를 해소했습니다.",
  },
  {
    id: "page-4",
    pageNumber: 4,
    title: "P4 · 부록 및 참고 자료",
    content:
      "부록 표와 원본 로그 링크는 최종 PDF 내보내기 전에 검수자 승인을 거쳐 확정됩니다.",
  },
];

export const BUNDLE_METRICS = [
  { label: "초기 번들 크기", before: "632 KB", after: "264 KB", delta: "-58.2%", afterRatio: 41.8 },
  { label: "메인 CSS 크기", before: "100%", after: "74%", delta: "-26.0%", afterRatio: 74.0 },
  { label: "프로덕션 빌드 시간", before: "86.5 초", after: "28.6 초", delta: "-67.0%", afterRatio: 33.1 },
  { label: "프로젝트 초기화", before: "162.2 초", after: "63.4 초", delta: "-61.0%", afterRatio: 39.1 },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "a11y-service",
    category: "company",
    companyLabel: "포그리트",
    name: "AI 웹 접근성 검수 서비스 (출시 전)",
    summary:
      "검수 진행 5단계 공개·사람 판정 잠금, AI 호출과 비용 절감, 대형 웹 페이지 동시 검수·확정 항목 AI 생략, 색상 좌표 자동 보정, DB 동시 처리 안정화를 맡은 AI 웹 접근성 검수 서비스",
    period: "2026.09 - 현재",
    stack: "React 19 · TypeScript · FastAPI · MySQL/MariaDB · RabbitMQ",
    highlights: ["AI 처리 232.47→52.18초", "위치 확인 비용 -88.9%"],
    metrics: [
      { label: "웹 AI 검수 시간", value: "-63.8%" },
      { label: "웹 입력 토큰", value: "-63.3%" },
      { label: "위치 확인 비용", value: "-88.9%" },
    ],
    problem:
      "웹 검수는 이미지 20장 제한과 페이지 전체 캡처에 묶여 있었고, AI에 넘기는 정보가 부족해 판정을 끝내지 못하는 경우가 있었습니다. 검수가 어느 단계까지 진행됐는지 보이지 않았고, DOM 결과는 규칙별로 흩어져 있었습니다. 1차 QA에서는 로그인 복원 중 화면이 깜빡이고, 다른 요소에 가려진 버튼이 통과되는 문제가 나왔습니다. 이미지 검수는 색상 준비와 본 검수에서 같은 AI 질문을 반복하고 원본 이미지를 여러 번 보내 시간과 비용이 늘었습니다. 여러 조직이 동시에 처음 실행하면 DB 교착, 작업 대기열(큐) 유실, 큰 OCR 문단의 메모리 과다 사용이 생겼습니다. 대형 웹 페이지는 AI 검토를 한 묶음씩 차례로 돌리고 같은 요소 정보를 반복해 보내 AI 검수에만 18~55분이 걸렸습니다. 결과가 이미 정해진 항목까지 매번 AI에 물었고, 진행 화면은 1.5초마다 입력·결과 파일 전체를 다시 읽었습니다. 숨겨진 요소와 겹친 경우까지 문제로 잡는 오탐과, 경계선에 찍혀 판정이 보류되는 색상 좌표도 남아 있었습니다.",
    solution:
      "원본 이미지를 검수에 바로 쓰고 20장이 넘으면 묶음으로 나눠 비교하게 했으며, AI에 넘기는 주변 정보를 보완했습니다. 수집·OCR·규칙 검사·AI 검토·검수 대기 5단계와 단계별 소요 시간을 실시간으로 보여 주고, 결과를 DOM 요소 순서별로 볼 수 있게 했습니다. 사람이 내린 최종 판정은 SHA-256 해시로 잠가 바뀌지 않게 하고, 판단 이유를 다음 AI 검수에 함께 넘겼습니다. 같은 요청이 두 번 실행되지 않게 막고(멱등 처리), 작업마다 별도 프로세스에서 돌게 분리했습니다. 핵심 로직에는 뮤테이션 테스트(코드를 일부러 바꿔 테스트가 잡아내는지 보는 방법)를 적용했고, 쿠키 보안 설정(HttpOnly·SameSite=Strict)을 낮추지 않고 로그인을 유지했습니다. 색상 준비 결과를 다시 쓰고, 원본 이미지는 한 번만 보내고, 위치 확인에는 가벼운 모델을 쓰고, 다시 쓰이지 않던 캐시 저장을 꺼서 AI 호출과 비용을 줄였습니다. 큐 작업은 최대 12회까지 다시 시도하게 했고, 큰 OCR 문단은 색상별 개수를 먼저 세어 필요한 색만 계산했습니다. DB 잠금은 기본 키로 찾은 범위에만 걸리게 좁히고, DB마다 TLS 설정을 나눴으며, S3 업로드는 DB 잠금 밖으로 뺐습니다. 웹 AI 검토는 최대 3묶음을 동시에 처리하고, 워커 하나가 동시에 맡는 작업은 3건으로 제한했습니다. 같은 요소 정보와 기본 스타일 13종은 한 번만 보내고, 규칙마다 필요한 정보만 보내게 줄였습니다. 안전 조건을 모두 통과한 11개 규칙·코드 조합은 AI에 묻지 않고 바로 확정했습니다. 속도가 빨라진 뒤 호출 한도에 걸리면 점점 길게 기다렸다가 다시 시도하고, 동시에 돌던 묶음이 함께 쉬어 가게 했습니다. 진행 중에는 상태 요약만 불러오고, 끝난 작업의 화면 데이터는 브라우저에 저장해 다시 썼습니다. 겹침 검사에서는 투명하거나 화면 밖에 있는 요소를 빼고, 대체 텍스트 점검에서는 일반 UI 단어를 제외하고 한국어 조사를 구분했습니다. 판정이 보류된 색상 항목은 에이전트가 원본 영역을 8배 확대하고 픽셀 대비를 다시 재서 좌표를 고치며, 그 과정을 실행 단계 화면에 실시간으로 보여 줍니다.",
    result:
      "웹 첨부 이미지 -60%(20장 기준 100→40장, 100장 기준 500→200장)·정보 부족 판정 실패 22→0건(검토 자료 719건), 이미지 AI 검수 호출 6→1회·보내는 이미지 89→4장·처리 시간 232.47→52.18초, 위치 확인 이미지 95→74장(-22.1%), 가벼운 모델로 위치 확인 비용 $0.1575→$0.0174(-88.9%), 캐시 저장 끄기로 요금 기준 입력 토큰 133,443→106,292(약 -20%), 판정 보류 색상 2→0건 자동 해결(4.10:1·3.84:1로 확정, 추가 시간 +4.4초), 대형 페이지 웹 AI 검수 17.8→6.4분(묶음별 시간 합계 대비 -63.8%), 웹 입력 토큰 7,204,780→2,642,330(-63.3%)·보내는 데이터 23.59→8.16MB(-65.4%), 같은 입력 재실행 비교에서 AI 호출 120→48회·입력 토큰 6,533,826→2,438,693(-62.7%)·비용 $16.67→$6.38(-61.7%)·기존 판정과 99.7% 일치, AI 호출 전 준비 시간 82.3→13.2초(-83.9%), 호출 한도 초과로 실패한 묶음 6→0건·끝내지 못한 AI 판단 144→0건, 진행 중 새로고침마다 큰 입력·결과 파일(약 1.11MB·0.97MB)을 다시 읽던 일 제거, 겹침 검사 검출 9→1건(숨김 요소 오탐 8건 제거), MySQL 9.6(2,374건)·MariaDB 12.3(2,396건) 테스트 통과, 뮤테이션 점수 85.40%→98.64%(결과 저장 모듈 99.25%).",
    screens: [
      {
        id: "a11y-review",
        title: "요소별 접근성 · AI 판정 대조",
        caption:
          "규칙 판단(SWAS)·AI 2차 판정·검사 근거와 대상 영역 크롭을 한 화면에서 대조하고 결과를 잠그는 검수 화면",
        imageSrc: "/screens/a11y-elements.webp",
        imageFit: "cover",
        sourceKind: "local-app",
      },
      {
        id: "a11y-lock",
        title: "페이지 구조 검수 · 요소 순서별 뷰",
        caption:
          "수집된 DOM 요소 순서별·규칙별 뷰 전환과 문서 기본 언어 등 13개 규칙·168개 결과를 확인하는 화면",
        imageSrc: "/screens/a11y-structure.webp",
        imageFit: "cover",
        sourceKind: "local-app",
      },
      {
        id: "a11y-batch",
        title: "이미지(최대 20장) · URL 검수 등록",
        caption:
          "이미지 다중 업로드(한 장 20MB·최대 20장) 및 URL·엑셀 일괄 등록과 실행 상태 필터링 화면",
        imageSrc: "/screens/a11y-register.webp",
        imageFit: "cover",
        sourceKind: "local-app",
      },
    ],
    liveDemoAnchor: "#demo-a11y",
  },
  {
    id: "swas",
    category: "company",
    companyLabel: "포그리트",
    name: "SWAS · 웹 접근성 검수 시스템",
    summary:
      "목록 조회 쿼리를 하나로 합쳐 응답을 줄이고, 공유 보고서의 증거 이미지와 PDF 발행이 빠지거나 중복되지 않게 다듬은 웹 접근성 검수 관리 시스템",
    period: "2026.06 - 현재",
    stack: "React · TypeScript · TanStack Query · Zustand · FastAPI",
    highlights: ["목록 응답 -31.4%", "키워드 검색 -46.2%"],
    problem:
      "보고서 목록(Report Summary)을 불러올 때 전체 개수와 목록을 따로 조회해 응답이 느렸습니다. 공유 문서에서 증거 이미지가 빠지거나, PDF 발행을 다시 시도할 때 같은 PDF가 두 번 발행될 위험이 있었습니다. 명도 대비 허용 범위가 잘못 적용되고, 기기별 정보를 저장하다 일부가 실패하면 입력한 내용이 사라졌습니다. 검수 큐 재시도가 빠지거나 PDF 상태가 다른 값으로 덮어써질 위험도 있었습니다.",
    solution:
      "전체 개수와 목록을 COUNT(*) OVER() 한 번의 쿼리로 함께 가져오게 바꿨습니다. React Compiler 기준으로 필요 없는 메모이제이션 코드를 정리했습니다. 공유 보고서 썸네일은 OTP 인증을 거쳐 보여 주고, 수동으로 등록한 이슈에 전체 화면 캡처를 대신 붙이던 처리를 없앴습니다. PDF는 건별 전송 기록을 남기고, 상태가 정해진 순서로만 바뀌게 제한했습니다. 비텍스트 명도 대비 입력값은 1.1~2.9 범위인지 검증하고, 자동 진단의 대비 수치를 함께 보여 줬습니다. 공유 보고서·문서·PDF에서 이미지·좌표·빈 행이 빠지지 않게 하고, 일부만 저장에 실패해도 입력을 유지한 채 다시 저장할 수 있게 했습니다. 큐로 보내기 전에 재시도 기록과 타임아웃을 남기고, DB의 현재 상태를 확인한 뒤에만 바꾸는 조건부 PDF 갱신을 적용했습니다.",
    result:
      "기본 목록 응답 80.85→55.48ms(-31.4%), 키워드 검색 52.02→27.98ms(-46.2%), 명도 대비 입력 1.1~2.9 범위 검증, 공유 보고서·문서·PDF·검수 큐 처리 안정화.",
    screens: [
      {
        id: "swas-summary",
        title: "AX 대시보드 · Report Summary 목록",
        caption:
          "좌측 그룹 트리(G1~G3)·차수별 저장 보고서를 단일 COUNT(*) OVER() 쿼리(80.85→55.48ms)로 조회하는 대시보드 화면",
        imageSrc: "/screens/swas-dashboard.webp",
        imageFit: "cover",
        sourceKind: "virtual-mock",
      },
      {
        id: "swas-evidence",
        title: "공유 보고서 · OTP 증거 썸네일 & 명도 대비",
        caption:
          "전체 캡처 fallback을 제거하고 OTP 인증 기반 개별 크롭 증거와 WCAG 명도 대비를 대조하는 공유 보고서 화면",
        imageSrc: "/screens/swas-shared-evidence.webp",
        imageFit: "cover",
        sourceKind: "virtual-mock",
      },
      {
        id: "swas-pdf",
        title: "진단 보고서 문서 & 비동기 PDF 발행",
        caption:
          "WCAG 2.2 카테고리별 Pass/Error 요약과 중복 발행을 차단하는 비동기 PDF 다운로드 문서 화면",
        imageSrc: "/screens/swas-pdf-document.webp",
        imageFit: "cover",
        sourceKind: "virtual-mock",
      },
    ],
  },
  {
    id: "knitlog",
    category: "company",
    companyLabel: "포그리트",
    name: "니트로그 · AI 지식관리 플랫폼",
    summary:
      "첫 화면에 필요 없는 큰 라이브러리를 따로 떼어 내 번들과 빌드 시간을 줄이고, 이메일 이미지 전송과 여러 페이지 PDF 저장을 안정화",
    period: "2024.12 - 현재",
    stack: "Vue.js 3 · PNPM · CKEditor · TanStack Query · Vite",
    highlights: ["초기 번들 -58.2%", "빌드 86.5→28.6초"],
    metrics: [
      { label: "초기 번들", value: "-58.2%" },
      { label: "빌드 시간", value: "-67%" },
      { label: "초기화 시간", value: "-61%" },
    ],
    problem:
      "CKEditor·ECharts 같은 큰 라이브러리가 첫 화면 번들에 함께 들어가 첫 로딩(632KB)과 빌드(86.5초)가 무거웠습니다. 이메일 이미지를 Base64로 넣어 토큰을 많이 쓰고 메일에서 이미지가 깨졌으며(엑박), 20MB 첨부 전송도 불안정했습니다. 여러 페이지 PDF를 저장할 때 저장 버튼이 제대로 동작하지 않았습니다.",
    solution:
      "첫 화면용(정적) 페이지와 기능 페이지의 import를 나누고, Vite manualChunks로 큰 라이브러리를 별도 파일로 분리했으며, 패키지 관리자를 PNPM으로 바꿨습니다. 이메일 이미지는 Base64 대신 S3에 올린 뒤 CID로 첨부하고, 파일은 FormData로 보내게 했습니다. Vue.js watch/computed로 페이지별 변경을 추적해 수정 전 상태로 되돌리면 저장 버튼이 다시 꺼지게 하고, TanStack Query로 API 응답을 캐싱했습니다.",
    result:
      "초기 번들 632→264KB(-58.2%), 메인 CSS -26%, 빌드 86.5→28.6초(-67%), 프로젝트 초기화 162.2→63.4초(-61%) 단축, 이메일 이미지 호환성·20MB 첨부 전송 안정화, PDF 저장 버튼 정확도 확보, TanStack Query 캐싱으로 중복 API 호출 제거.",
    screens: [
      {
        id: "knitlog-pdf",
        title: "UX GPT Playground & 참조 데이터 대조",
        caption:
          "학습된 사내 레퍼런스 기반 AI 질의응답과 출처·버전 참조 데이터를 나란히 검증하는 실서비스 화면",
        imageSrc: "/screens/knitlog-playground.webp",
        imageFit: "cover",
        sourceKind: "public-service",
      },
      {
        id: "knitlog-cid",
        title: "Chat Dashboard · 응답 평점 & 추이 분석",
        caption:
          "ECharts 3종(Bar·Line·Stacked)으로 기간별 응답 평점·추이·건수와 ASK Top3를 집계하는 대시보드 화면",
        imageSrc: "/screens/knitlog-dashboard.webp",
        imageFit: "cover",
        sourceKind: "virtual-mock",
      },
      {
        id: "knitlog-bundle",
        title: "File Drive · 멀티 페이지 PDF 편집",
        caption:
          "페이지별 원본 비교로 수정 원복 시 저장 버튼을 제어하는 CKEditor 기반 멀티 페이지 PDF 편집 화면",
        imageSrc: "/screens/knitlog-filedrive.webp",
        imageFit: "cover",
        sourceKind: "virtual-mock",
      },
    ],
    serviceUrl: "https://knitlog.ai",
  },
  {
    id: "heatmap",
    category: "company",
    companyLabel: "포그리트",
    name: "뷰저블 히트맵 · 실시간 행동 시각화",
    summary:
      "초당 500건씩 들어오는 마우스 이동을 화면 프레임 단위로 모아 그려 부하를 줄이고, 드래그로 여러 버튼을 묶어 보는 기능을 만든 히트맵",
    period: "2024.06 - 현재",
    stack: "Vue.js 2 · Canvas API · Vuex · WebSocket · ECharts",
    highlights: ["ScriptDuration -17.1%", "TaskDuration -15.1%"],
    metrics: [
      { label: "ScriptDuration", value: "-17.1%" },
      { label: "TaskDuration", value: "-15.1%" },
      { label: "드래그 임계값", value: "8px 스냅" },
    ],
    problem:
      "마우스 이동 이벤트가 초당 500건 들어올 때마다 바로 화면(Canvas)을 다시 그리고 DOM 요소를 반복해서 찾아 메인 스레드 부하가 컸습니다. 여러 버튼을 묶어 통계를 볼 때 영역 단위로 고르거나 빼기가 번거로웠습니다. Safari의 SVG 깨짐과 Chrome의 서드파티 쿠키 차단에도 대응해야 했습니다. AI 기능이 제한된 계정에도 AI 메뉴가 보였습니다.",
    solution:
      "마우스 이벤트를 requestAnimationFrame(rAF)으로 모아 한 프레임에 한 번만 그리고, 찾은 DOM 요소는 캐시해 다시 쓰게 했습니다. 이벤트가 없을 때는 그리기 반복을 멈추고, 차트(ECharts)는 바뀐 부분만 업데이트했습니다. DOM이 바뀌거나 화면 크기가 달라지면 MutationObserver·ResizeObserver로 Canvas 위치를 자동으로 맞췄습니다. 빈 공간을 8px 이상 드래그하면 여러 버튼을 하나의 박스로 묶고, 클릭으로 개별 버튼을 뺄 수 있게 했습니다. Safari SVG는 CSS로 바꾸고, iframe 쿠키에는 SameSite=None; Secure를 적용했습니다. 조건을 충족하는 계정은 선택한 도메인에서 방문이 가장 많은 페이지로 AI 리포트를 만들고, 이미 만든 리포트가 있으면 복원 안내를 보여 줬습니다. AI 기능 제한 계정에는 대시보드·리포트의 MINE 메뉴를 숨기고, 직접 URL 접근 차단까지 적용했습니다.",
    result:
      "Headless Chromium에서 같은 조건(500 move/s, 50 click/s)으로 잰 결과 스크립트 실행 시간(ScriptDuration) 17.1%·작업 시간(TaskDuration) 15.1% 단축, 이벤트가 없을 때 그리기 반복을 멈춰 불필요한 CPU 연산 제거, DOM·화면 크기 변경 시 Canvas 위치 자동 맞춤, 드래그로 묶은 버튼의 5종 그룹 통계(클릭률·PV당 클릭 등) 즉시 재계산, 최다 방문 페이지 기반 AI 리포트 생성·기존 리포트 복원 안내, AI 기능 제한 계정의 MINE 메뉴 숨김·직접 URL 접근 차단.",
    screens: [
      {
        id: "heatmap-live",
        title: "실시간 히트맵 · 클릭·무브 캔버스 오버레이",
        caption:
          "3초 수명 + 클릭·무브 캔버스 오버레이와 다크 필 농도 슬라이더·실시간 접속자 BarChart 컨트롤러 화면",
        imageSrc: "/screens/heatmap-live.webp",
        imageFit: "cover",
        sourceKind: "virtual-mock",
      },
      {
        id: "heatmap-group",
        title: "UX Heatmap · 8px 드래그 버튼 그룹핑",
        caption:
          "드래그 선택 영역과 #B6FF1B 개별 제외 X 표시, Group(N) 5종 통합 지표 툴팁을 제공하는 리포트 화면",
        imageSrc: "/screens/heatmap-cta.webp",
        imageFit: "cover",
        sourceKind: "virtual-mock",
      },
      {
        id: "heatmap-guard",
        title: "Segmenting CTA · 클릭 사용자 비교 분석",
        caption:
          "선택 CTA 크롭·유입경로 순위(Clicked/Unclicked)와 전체 사용자 대비 PV·체류시간 비교 차트 화면",
        imageSrc: "/screens/heatmap-metrics.webp",
        imageFit: "cover",
        sourceKind: "virtual-mock",
      },
    ],
    liveDemoAnchor: "#demo-heatmap",
    serviceUrl: "https://www.beusable.net/ko/uxheatmap",
  },
  {
    id: "beusable-home",
    category: "company",
    companyLabel: "포그리트",
    name: "뷰저블 홈페이지 · CX 트렌드 대시보드",
    summary:
      "EJS 서버 템플릿 페이지에 amCharts 차트 4종을 Vue 컴포넌트로 붙이고, 문의하기(Contact Us) 400 오류를 해결",
    period: "2024.06 - 현재",
    stack: "EJS · Vue.js 2 · amCharts",
    highlights: ["amCharts 4종 통합", "약 3주 내 구축"],
    problem:
      "서버에서 HTML을 만드는 EJS 페이지에 여러 종류의 차트를 넣어야 했습니다. 문의하기(Contact Us)를 보낼 때 400 오류도 반복됐습니다.",
    solution:
      "트리맵·히트맵·파이·MPTI 차트 4종(amCharts)을 Vue 컴포넌트로 만들어 EJS 페이지에 붙였습니다. 400 오류의 원인을 찾아 고쳤습니다.",
    result: "약 3주 만에 대시보드 구축, 고객 문의 경로 안정화.",
    screens: [
      {
        id: "beusable-charts",
        title: "CX 벤치마크 · 요일/시간대 히트맵",
        caption:
          "66개 업종·2,178곳 방문 기록을 집계해 업종 선택 시 전체 평균과 나란히 비교하는 리포트 화면",
        imageSrc: "/screens/beusable-cx-hero.webp",
        imageFit: "cover",
        sourceKind: "public-service",
      },
      {
        id: "beusable-contact",
        title: "업종 기준선 8대 지표 비교",
        caption:
          "세션당 페이지 수·평균 체류시간·재방문 비율·롤백 비율을 전체 평균 분포선과 대조하는 화면",
        imageSrc: "/screens/beusable-cx-benchmark.webp",
        imageFit: "cover",
        sourceKind: "public-service",
      },
      {
        id: "beusable-table",
        title: "10개 업종 순위 · 정렬 테이블",
        caption:
          "대분류 10개 업종별 바 차트 비교와 열 정렬이 가능한 한눈에 보기 데이터 테이블",
        imageSrc: "/screens/beusable-cx-table.webp",
        imageFit: "cover",
        sourceKind: "public-service",
      },
    ],
    serviceUrl: "https://www.beusable.net/ko/cxdata/report",
  },
  {
    id: "nialabs",
    category: "company",
    companyLabel: "니아랩스",
    name: "니아랩스 · Nuseum / KISS / ATO / 5M",
    summary:
      "NFT 거래·IPFS 발행·QR 지갑부터 거래소 공시 알림(1분 스케줄러)까지, 4개 서비스의 사용자·관리자 화면 구축",
    period: "2021.12 - 2023.02",
    stack: "Next.js · Web3.js · IPFS · Laravel · MySQL",
    highlights: ["4개 서비스 납품", "1분 스케줄러 알림"],
    problem:
      "NFT 거래는 판매 상태와 기간에 따라 예외 처리가 필요했습니다. 본인 인증과 QR 지갑 연결 흐름도 만들어야 했습니다. 거래소 공시 알림은 같은 알림이 반복해서 가지 않게 막아야 했습니다.",
    solution:
      "판매 상태별로 화면을 나누고, S3·IPFS 저장·발행 화면을 만들었습니다. Cool SMS로 문자 인증 흐름을 구현했습니다. 1분마다 도는 스케줄러로 알림 발송 상태를 관리했습니다.",
    result:
      "4개 서비스의 사용자·관리자 기능과 백엔드 스케줄러 납품, 클라이언트 QA 대응.",
    screens: [
      {
        id: "nialabs-nft",
        title: "Nuseum · NFT 거래 & IPFS 발행",
        caption:
          "판매 기간·상태별 화면 분기와 S3·IPFS 저장 및 QR 지갑 연동 플로우",
        imageSrc: "/screens/nialabs-nft.webp",
        imageFit: "cover",
        sourceKind: "virtual-mock",
      },
      {
        id: "nialabs-alert",
        title: "KISS · 거래소 공시 알림 스케줄러",
        caption:
          "1분 스케줄러 기반 중복 알림 제어 테이블과 Cool SMS 인증 흐름 관리 화면",
        imageSrc: "/screens/nialabs-alert.webp",
        imageFit: "cover",
        sourceKind: "virtual-mock",
      },
    ],
  },
];

export const PERSONAL_PROJECTS: ArchiveProject[] = [
  {
    id: "weekly-worklog",
    category: "personal",
    companyLabel: "개인 프로젝트",
    name: "Weekly Worklog · 주간 업무일지 & 이력서 요약 자동화",
    summary:
      "Git 커밋·메모·로컬 AI 대화를 모아 업무일지·주간 요약·이력서 초안을 만들고, 고른 내용만 Notion에 반영",
    period: "2026.11 - 2026.12",
    stack: "React · TypeScript · Node.js · OpenAI API · Notion API · Stryker",
    highlights: ["Git·AI 대화 수집", "Stryker 뮤테이션 검증"],
    problem:
      "커밋 메시지만 보고 업무일지를 쓰면 작업 배경과 중간에 해결한 문제를 놓치기 쉬웠습니다. 매주 Notion 정리와 이력서 반영에도 같은 시간이 반복해서 들었습니다.",
    solution:
      "Git 커밋·변경 내용, 메모, 로컬 AI 대화(Claude Code·Codex·Antigravity 등)를 모아 일별 일지·주간 요약·이력서용 요약 초안을 만드는 웹앱을 개발했습니다. Notion API로 기존 기록과 비교한 뒤 고른 내용만 반영하게 했습니다.",
    result:
      "React·Node 모노레포 구성, 근거 확인에 실패하거나 시간이 초과되면 기존 초안 유지, 단위·UI·Stryker 뮤테이션 테스트 구성, GitHub 공개.",
    screens: [
      {
        id: "worklog-collect",
        title: "소스 수집 & 일별 업무일지 초안",
        caption:
          "Git 저장소 커밋·작업 메모·Codex/Claude Code/Antigravity 대화를 모아 날짜별 초안을 생성하는 화면",
        imageSrc: "/screens/worklog-daily.webp",
        imageFit: "cover",
        sourceKind: "local-app",
      },
      {
        id: "worklog-notion",
        title: "주간 업무 요약 & Notion 연동",
        caption:
          "로컬·OpenAI 요약 초안과 기존 Notion 주차 페이지를 불러와 주간 업무 정리를 완성하는 화면",
        imageSrc: "/screens/worklog-weekly.webp",
        imageFit: "cover",
        sourceKind: "local-app",
      },
      {
        id: "worklog-resume",
        title: "이력서용 요약 & 프로젝트명 매핑",
        caption:
          "최근 3개월 Notion 주차 기록을 불러와 프로젝트명 매핑 후 이력서 경력 문장으로 요약하는 화면",
        imageSrc: "/screens/worklog-resume.webp",
        imageFit: "cover",
        sourceKind: "local-app",
      },
    ],
    githubUrl: "https://github.com/KimSeoYeon23/weekly-worklog",
  },
];

// 프로젝트 글·지표·화면은 이 레코드 하나만 쓴다 (무대 데모와 경력 목록이 같은 데이터를 본다).
export const getArchiveProject = (id: ArchiveProjectId): ArchiveProject => {
  const project = [...ARCHIVE_PROJECTS, ...PERSONAL_PROJECTS].find(
    (item) => item.id === id
  );
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
};
