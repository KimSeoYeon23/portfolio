import type { DocumentPage } from "@/lib/dirty-tracker";

export type CaseStudyMetric = {
  label: string;
  value: string;
};

export type CaseStudyItem = {
  id: string;
  project: string;
  period: string;
  stack: string[];
  problem: string;
  solution: string;
  results: string[];
  metrics: CaseStudyMetric[];
};

export type ArchiveProjectId =
  | "axium"
  | "swas"
  | "knitlog"
  | "heatmap"
  | "beusable-home"
  | "nialabs"
  | "weekly-worklog";

export type ProjectScreenId =
  | "axium-review"
  | "axium-lock"
  | "axium-batch"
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

export const CASE_STUDIES: Record<"heatmap" | "a11y" | "statePerf", CaseStudyItem> = {
  heatmap: {
    id: "heatmap",
    project: "뷰저블 히트맵 · 실시간 행동 시각화",
    period: "2024.06 - 현재",
    stack: ["Vue.js 2", "Canvas API", "Vuex", "WebSocket", "ECharts"],
    problem:
      "마우스 이동 이벤트가 초당 수백 건씩 들어올 때마다 매번 화면(Canvas)을 즉시 다시 그리고 DOM 요소를 반복 조회해 메인 스레드 부하가 커졌습니다. 또 여러 버튼을 묶어 통계를 볼 때 영역 단위로 선택·제외하기가 번거로웠습니다.",
    solution:
      "마우스 이동을 이벤트마다 즉시 그리지 않고 브라우저 프레임(requestAnimationFrame)에 맞춰 한 번에 반영하도록 바꿨으며, 자주 찾는 DOM 요소는 캐시해 재조회 비용을 줄였습니다. 이벤트가 없을 때는 렌더링 루프를 자동 중지하고, 빈 공간을 8px 이상 드래그해 여러 버튼을 단일 박스로 묶고 클릭으로 개별 제외하는 그룹핑 인터랙션을 구현했습니다.",
    results: [
      "Headless Chromium 동일 부하(500 move/s, 50 click/s) 실측: 스크립트 실행 시간(ScriptDuration) 17.1%, 작업 시간(TaskDuration) 15.1% 단축",
      "이벤트가 없는 유휴 구간에서 rAF 루프를 자동 중지해 불필요한 CPU 연산 제거",
      "8px 드래그 스냅·개별 클릭 제외 시 단일 외곽 박스와 5종 그룹 통계(클릭률·PV당 클릭 등) 즉시 재계산",
    ],
    metrics: [
      { label: "ScriptDuration", value: "-17.1%" },
      { label: "TaskDuration", value: "-15.1%" },
      { label: "드래그 임계값", value: "8px 스냅" },
    ],
  },
  a11y: {
    id: "a11y",
    project: "Axium · AI 웹 접근성 검수 서비스",
    period: "2026.09 - 현재",
    stack: ["React 19", "TypeScript", "FastAPI", "MySQL/MariaDB", "RabbitMQ"],
    problem:
      "자동 검수가 어느 단계에서 진행 중인지 파악하기 어렵고, 검수 결과가 화면 순서(DOM)와 무관하게 흩어져 있어 검수자가 대조하기 불편했습니다. 인접 요소에 가려진 버튼이 오통과되거나, 검수자가 내린 판단 사유가 다음 AI 재검수에 이어지지 않는 문제도 있었습니다. 또한 색상 준비와 본 검수 간 중복 AI 호출·원본 이미지 반복 전송으로 처리 시간과 모델 비용이 커졌고, MySQL·MariaDB 환경에서 동시 요청 시 교착이 발생했습니다. 대형 웹 페이지는 규칙별 AI 검토를 한 묶음씩 순차 실행하고 같은 요소 정보를 항목마다 반복 전송해 AI 검수에만 18~55분이 걸렸고, 얇은 선·경계면에 찍힌 색상 좌표는 '확인 불가'로 남아 사람이 다시 지정해야 했습니다.",
    solution:
      "수집·OCR·규칙 엔진·AI 2차 검토·검수 대기 5단계 진행 상태를 한눈에 추적하고, DOM 요소 순서별·규칙별로 전환해 볼 수 있게 구성했습니다. 사람이 내린 최종 판정은 정규화 후 SHA-256 해시로 잠그고, 재검수 시 선행 검수자의 판단 사유를 AI 문맥에 함께 전달하도록 연결했습니다. 아울러 색상 준비 결과 재사용·원본 이미지 공유·경량 모델 선택·비재사용 캐시 저장 해제로 중복 AI 호출과 전송 비용을 줄이고, 빈 범위 잠금을 제거한 기본 키 조회로 MySQL·MariaDB 동시 요청 교착을 해소했습니다. 웹 AI 검토는 최대 3묶음 병렬 처리로 바꾸고 중복 요소·기본 스타일 값을 한 번만 보내는 전달 형식(v9)으로 압축했으며, 판정 보류된 색상 항목은 에이전트가 원본 영역 확대·픽셀 대비 재측정으로 좌표를 보정하고 그 과정을 실행 단계 화면에 실시간 표시하도록 했습니다.",
    results: [
      "5단계 실행 흐름과 단계별 소요 시간(ms)을 실시간으로 추적해 검수 진행 상황 가시화",
      "요소 순서별 보기와 24×24px 겹침 영역·명도 대비 근거 부족 보류 항목 분리로 검수 오판 감소",
      "최종 판정 SHA-256 해시 잠금 및 검수 이력 주입으로 반복 AI 재검수의 판단 일관성 확보",
      "색상 준비 재사용·원본 공유·경량 모델·캐시 제어로 AI 호출 6→1회, 전송 이미지 89→4장, 처리 시간 232.47→52.18초, 모델 비용 -88.9%, 입력 토큰 약 -20% 절감 및 MySQL·MariaDB 동시 요청 교착 해소",
      "웹 AI 검수 병렬화로 대형 페이지 소요 17.8→6.4분(-63.8%), 전달 형식 압축으로 입력 토큰 720만→264만(-63.3%)·전송량 23.59→8.16MB(-65.4%) 절감",
      "색상 좌표 보정 에이전트로 판정 보류 2→0건 자동 구제(4.10:1·3.84:1 확정, 추가 시간 +4.4초) 및 숨김 요소 겹침 오탐 9→1건 정리",
    ],
    metrics: [
      { label: "웹 AI 검수", value: "17.8→6.4분" },
      { label: "웹 입력 토큰", value: "-63.3%" },
      { label: "모델 비용", value: "-88.9%" },
    ],
  },
  statePerf: {
    id: "statePerf",
    project: "니트로그 · AI 지식관리 플랫폼",
    period: "2024.12 - 현재",
    stack: ["Vue.js 3", "PNPM", "CKEditor", "TanStack Query", "Vite"],
    problem:
      "CKEditor·ECharts 등 대용량 라이브러리가 초기 번들에 포함되어 첫 로딩(632KB)과 빌드(86.5초)가 무거웠고, Base64 이메일 이미지 토큰 과소비·엑박, 20MB 첨부 불안정, 멀티 페이지 PDF 저장 버튼 오작동이 발생했습니다.",
    solution:
      "정적/기능 페이지 임포트 분리, Vite manualChunks 청크 분리, PNPM 전환을 적용했습니다. 또한 Base64→S3→CID 파이프라인과 FormData 전송, Vue.js watch/computed 기반 페이지별 변경 추적 및 TanStack Query 캐싱을 구현했습니다.",
    results: [
      "초기 번들 632KB→264KB(-58.2%), 메인 CSS -26%, 빌드 86.5초→28.6초(-67%), 초기화 162.2초→63.4초(-61%)",
      "Base64→S3→CID 전환과 20MB FormData로 이메일 호환성·전송 안정성 확보",
      "멀티 페이지 PDF 저장 버튼 정확도 확보 및 중복 사용자 API 호출 제거",
    ],
    metrics: [
      { label: "초기 번들", value: "-58.2%" },
      { label: "빌드 시간", value: "-67%" },
      { label: "초기화 시간", value: "-61%" },
    ],
  },
};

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
    id: "axium",
    category: "company",
    companyLabel: "포그리트",
    name: "Axium · AI 웹 접근성 검수 서비스",
    summary:
      "5단계 파이프라인·SHA-256 판정 잠금, AI 호출·전송 최적화와 웹 검수 병렬화, 색상 좌표 보정 에이전트, DB 동시성 안정화를 구현한 AI 웹 접근성 검수 플랫폼",
    period: "2026.09 - 현재",
    stack: "React 19 · TypeScript · FastAPI · MySQL/MariaDB · RabbitMQ",
    highlights: ["AI 처리 232.47→52.18초", "모델 비용 -88.9%"],
    problem:
      "웹 검수가 20장 제한·전체 캡처에 묶여 있었고 문맥 부족으로 판정을 마치지 못하는 사례가 있었습니다. 1차 QA에서도 단계별 진행 추적 부재, 흩어진 DOM 결과, 로그인 복원 깜빡임, 가려진 요소 오통과가 확인됐습니다. 또한 색상 준비와 본 검수 간 중복 AI 호출·원본 이미지 반복 첨부로 처리 시간과 비용이 늘었고, 조직 간 동시 첫 실행 시 DB 교착·큐 유실·대형 OCR 문단 메모리 과다 사용도 발생했습니다. 대형 웹 페이지는 규칙별 AI 검토 순차 실행과 요소 정보 중복 전송으로 AI 검수에만 18~55분이 걸렸고, 진행 화면은 1.5초마다 입력·결과 파일 전체를 다시 읽었으며, 숨김 요소와의 겹침 오탐과 경계선에 찍힌 색상 좌표의 판정 보류도 남아 있었습니다.",
    solution:
      "원본 이미지·20장 초과 묶음 비교와 문맥 전달을 확장하고, 단계별 상태·요소 순서별 보기·SHA-256 최종 결정 잠금·사람 판단 이력의 후속 AI 전달을 구현했습니다. 프로세스 격리·멱등 처리·뮤테이션 테스트 및 HttpOnly·SameSite=Strict 세션 유지도 적용했습니다. 색상 준비 결과 재사용·원본 이미지 묶음 공유·위치 확인 경량 모델 선택·비재사용 캐시 저장 해제로 AI 호출과 비용을 절감하고, 큐 최대 12회 재시도·OCR 색상 빈도 선집계(동률/충돌 시 fallback)·빈 범위 잠금 제거(기본 키 조회)·DB별 TLS 분리를 적용했습니다. 웹 AI 검토 최대 3묶음 병렬 처리·워커당 동시 작업 3건 제한, 중복 요소·기본 스타일 13종을 한 번만 보내는 전달 형식(v9), S3 업로드의 DB 잠금 분리와 진행 중 상태 요약 조회·완료 데이터 브라우저 캐시를 적용했습니다. 겹침 검사에서 투명·화면 밖 요소를 제외하고 대체 텍스트 점검에 일반 UI 단어 제외·한국어 조사 경계를 반영했으며, 판정 보류 색상 항목은 에이전트가 원본 영역 8배 확대·픽셀 대비 재측정으로 좌표를 보정하고 실행 단계 화면에 실시간 표시하도록 했습니다.",
    result:
      "AI 검수 호출 6→1회·전송 이미지 89→4장·처리 시간 232.47→52.18초, 위치 확인 이미지 95→74장(-22.1%), 경량 모델 비용 $0.1575→$0.0174(-88.9%), 입력 토큰 133,443→106,292(약 -20%), 첨부 이미지 100→40장(100장 WEB 500→200장)·문맥 부족 22→0건 해소, 뮤테이션 점수 85.40%→98.64%(결과 저장 99.25%), MySQL 9.6(2,374건)·MariaDB 12.3(2,396건) 테스트 통과, 웹 AI 검수 17.8→6.4분(-63.8%·약 2.77배), 웹 입력 토큰 7,204,780→2,642,330(-63.3%)·전송량 23.59→8.16MB(-65.4%), 진행 중 조회 시 입력·결과 파일(약 1.11MB·0.97MB) 반복 로드 제거, 겹침 검사 검출 9→1건(숨김 요소 오탐 8건 제거), 판정 보류 색상 2→0건 자동 구제(4.10:1·3.84:1, 추가 시간 +4.4초).",
    screens: [
      {
        id: "axium-review",
        title: "요소별 접근성 · AI 판정 대조",
        caption:
          "규칙 판단(SWAS)·AI 2차 판정·검사 근거와 대상 영역 크롭을 한 화면에서 대조하고 결과를 잠그는 검수 화면",
        imageSrc: "/screens/axium-elements.webp",
        imageFit: "cover",
        sourceKind: "local-app",
      },
      {
        id: "axium-lock",
        title: "페이지 구조 검수 · 요소 순서별 뷰",
        caption:
          "수집된 DOM 요소 순서별·규칙별 뷰 전환과 문서 기본 언어 등 13개 규칙·168개 결과를 확인하는 화면",
        imageSrc: "/screens/axium-structure.webp",
        imageFit: "cover",
        sourceKind: "local-app",
      },
      {
        id: "axium-batch",
        title: "이미지(최대 20장) · URL 검수 등록",
        caption:
          "이미지 다중 업로드(한 장 20MB·최대 20장) 및 URL·엑셀 일괄 등록과 실행 상태 필터링 화면",
        imageSrc: "/screens/axium-register.webp",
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
      "단일 윈도우 쿼리 최적화와 OTP 증거 이미지·PDF 비동기 발행 안정화를 구현한 검수 관리 시스템",
    period: "2026.06 - 현재",
    stack: "React · TypeScript · TanStack Query · Zustand · FastAPI",
    highlights: ["목록 응답 -31.4%", "키워드 검색 -46.2%"],
    problem:
      "Report Summary 목록 조회 시 COUNT·목록 쿼리가 분리되어 응답 지연이 있었고, 공유 문서 증거 이미지 누락과 PDF 재시도 중복 발행 위험이 존재했습니다. 또한 명도 대비 허용 범위 오적용, 기기별 부분 저장 실패 시 입력 유실, 검수 큐 재시도 누락 및 PDF 상태 덮어쓰기 위험도 있었습니다.",
    solution:
      "COUNT(*) OVER() 단일 쿼리로 통합하고, React Compiler 기준 불필요한 메모이제이션 정리·OTP 썸네일 인증·수동 이슈 전체 캡처 fallback 제거·PDF 건별 전송 기록 및 상태 전이 제한을 구현했습니다. 아울러 비텍스트 명도 대비 입력 범위(1.1~2.9) 검증·자동 진단 대비 수치 표시, 공유·문서·PDF 이미지·좌표·빈 행 보존 및 부분 실패 시 입력 유지 재저장, 큐 전송 전 재시도 기록·타임아웃과 DB 현재 상태 확인 기반 조건부 PDF 갱신을 적용했습니다.",
    result:
      "기본 목록 응답 80.85→55.48ms(-31.4%), 키워드 검색 52.02→27.98ms(-46.2%) 단축, 명도 대비(1.1~2.9) 검증 정확도 확보 및 공유·문서·PDF·검수 큐 처리 안정화.",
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
      "Vite 청크 분리·PNPM 전환으로 번들과 빌드를 단축하고 이메일 CID·멀티 페이지 PDF 저장을 안정화",
    period: "2024.12 - 현재",
    stack: "Vue.js 3 · PNPM · CKEditor · TanStack Query · Vite",
    highlights: ["초기 번들 -58.2%", "빌드 86.5→28.6초"],
    problem:
      "CKEditor·ECharts 등 대용량 라이브러리가 초기 번들에 포함되어 첫 로딩(632KB)과 빌드(86.5초)가 무거웠고, Base64 이메일 이미지 토큰 과소비·엑박, 20MB 첨부 불안정, 멀티 페이지 PDF 저장 버튼 오작동이 발생했습니다.",
    solution:
      "정적/기능 페이지 임포트 분리, Vite manualChunks 청크 분리, PNPM 전환을 적용했습니다. 또한 Base64→S3→CID 파이프라인과 FormData 전송, Vue.js watch/computed 기반 페이지별 변경 추적 및 TanStack Query 캐싱을 구현했습니다.",
    result:
      "초기 번들 632→264KB(-58.2%), 메인 CSS -26%, 빌드 86.5→28.6초(-67%), 초기화 162.2→63.4초(-61%) 단축 및 이메일 호환성·PDF 저장 정확도·API 캐싱 확보.",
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
      "초당 500건 마우스 이벤트를 rAF 배치·캐시로 최적화하고 8px 드래그 버튼 그룹핑을 구현한 히트맵",
    period: "2024.06 - 현재",
    stack: "Vue.js 2 · Canvas API · Vuex · WebSocket · ECharts",
    highlights: ["ScriptDuration -17.1%", "TaskDuration -15.1%"],
    problem:
      "초당 500건의 mousemove마다 즉시 Canvas를 다시 그리고 querySelector를 반복 호출해 메인 스레드 부하가 커졌습니다. Safari SVG 깨짐, Chrome 서드파티 쿠키 차단, 정책 계정의 AI 메뉴 노출도 해결해야 했습니다.",
    solution:
      "rAF 배치 처리, selector cache, 유휴 상태 overlay 중지, ECharts 부분 업데이트, MutationObserver·ResizeObserver 기반 Canvas 위치 동기화, 8px 드래그 버튼 그룹핑을 구현했습니다. Safari SVG는 CSS로 대체하고 iframe 쿠키(SameSite=None; Secure), 조건 충족 계정 대상 선택 도메인 최다 방문 페이지 기반 AI 리포트 생성·기존 리포트 복원 안내 및 AI 기능 제한 계정의 대시보드·리포트 MINE 메뉴 숨김·직접 URL 접근 차단까지 처리했습니다.",
    result:
      "Headless Chromium 동일 조건(500 move/s, 50 click/s) 실측 ScriptDuration 17.1%·TaskDuration 15.1% 단축, DOM 변경·리사이즈 자동 동기화, 최다 방문 페이지 기반 AI 리포트 생성·복원 안내 및 AI 기능 제한 계정의 MINE 메뉴 숨김·직접 URL 접근 차단 완료.",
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
      "EJS 서버 템플릿 환경에 amCharts 4종 Vue 컴포넌트를 통합하고 Contact Us 400 오류를 해결",
    period: "2024.06 - 현재",
    stack: "EJS · Vue.js 2 · amCharts",
    highlights: ["amCharts 4종 통합", "약 3주 내 구축"],
    problem:
      "EJS 서버 템플릿 환경에서 다종 차트를 통합해야 했고 Contact Us 400 에러가 반복됐습니다.",
    solution:
      "amCharts 4종(treemap·heatmap·pie·MPTI) Vue 컴포넌트를 EJS에 마운트하고 400 에러 원인을 수정했습니다.",
    result: "약 3주 내 대시보드 구축 완료 및 고객 문의 경로 안정화.",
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
      "NFT 거래·IPFS 발행·QR 지갑·거래소 공시 1분 스케줄러 알림까지 4개 서비스 사용자·관리자 구축",
    period: "2021.12 - 2023.02",
    stack: "Next.js · Web3.js · IPFS · Laravel · MySQL",
    highlights: ["4개 서비스 납품", "1분 스케줄러 알림"],
    problem:
      "NFT 거래 상태·기간 예외 처리, 인증·QR 지갑 흐름, 거래소 공시 중복 알림 제어가 필요했습니다.",
    solution:
      "상태별 화면 분기, S3·IPFS 저장/발행 UI, Cool SMS 인증 흐름, 1분 스케줄러 기반 알림 상태 제어를 구현했습니다.",
    result:
      "4개 서비스의 사용자·관리자 및 백엔드 스케줄러 기능 납품 및 클라이언트 QA 대응.",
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
      "Git 커밋·메모·로컬 AI 대화를 수집해 일지·주간 요약·이력서 초안을 생성하고 Notion에 선택 반영",
    period: "2026.11 - 2026.12",
    stack: "React · TypeScript · Node.js · OpenAI API · Notion API · Stryker",
    highlights: ["Git·AI 대화 수집", "Stryker 뮤테이션 검증"],
    problem:
      "커밋 메시지만 보고 업무일지를 작성하면 작업 배경과 중간 문제 해결 맥락을 놓치기 쉽고, 매주 노션 정리와 이력서 반영에 반복 시간이 들었습니다.",
    solution:
      "Git 커밋·변경 내용, 메모, 로컬 AI 대화(Claude Code·Codex·Antigravity 등)를 수집해 일별 일지·주간 요약·이력서용 요약 초안을 생성하고 Notion API로 기존 기록과 비교해 선택 반영하는 웹앱을 개발했습니다.",
    result:
      "React·Node 모노레포 구성, 근거 검증 실패·시간 초과 시 기존 초안 보존, 단위·UI·Stryker 뮤테이션 테스트 구성 (GitHub 공개).",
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
