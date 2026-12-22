# 김서연 · Frontend Developer Portfolio

뷰저블 히트맵 성능 최적화와 AI 웹 접근성 검수 워크플로를 직접 조작해 볼 수 있는 인터랙티브 포트폴리오입니다.

- **배포 URL**: https://portfolio.yeonarchive.com
- **기술 스택**: Next.js 16 (App Router, `output: "export"`), React 19, TypeScript, Tailwind CSS v4, Radix UI, Zustand, Vitest
- **폰트**: `IBM Plex Sans KR`, `IBM Plex Mono` (`next/font/google`, `src/app/layout.tsx`)
- **배포 대상**: Cloudflare Workers Static Assets (`wrangler.jsonc`, `./out`)

## 개발 및 검증 명령

```bash
pnpm dev                 # 로컬 개발 서버 (http://localhost:3000)
pnpm exec tsc --noEmit   # 타입 체크
pnpm run lint            # ESLint
pnpm run build           # 정적 빌드 (./out 생성)
```
