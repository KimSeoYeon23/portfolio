import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { ThemeSync } from "@/components/workbench/ThemeSync";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
});

const SITE_URL = "https://portfolio.yeonarchive.com";
const SITE_TITLE = "김서연 | Frontend Developer — Interactive Portfolio";
const SITE_DESCRIPTION =
  "뷰저블 히트맵 성능 최적화와 Axium AI 웹 접근성 검수 워크플로를 직접 조작해 볼 수 있는 프론트엔드 개발자 김서연의 포트폴리오입니다.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/",
    siteName: "김서연 Portfolio",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`dark h-full ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full antialiased">
        <ThemeSync />
        {children}
      </body>
    </html>
  );
}
