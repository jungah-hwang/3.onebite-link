import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FoldersProvider } from "@/components/FoldersProvider";
import { LinksProvider } from "@/components/LinksProvider";
import { UserProvider } from "@/components/UserProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_NAME = "한입 링크";
const DESCRIPTION = "쌓아두기만 했던 링크를, 폴더로 깔끔하게 정리하세요.";
const THUMBNAIL = {
  url: "/thumbnail.png",
  width: 2400,
  height: 1260,
  alt: SITE_NAME,
};

// 파비콘은 app/favicon.ico 파일 규칙으로 자동 설정된다.
// openGraph에 title/description을 두지 않아야 각 페이지의 값이 채워진다.
export const metadata: Metadata = {
  // 지정하지 않으면 Next.js 기본값(로컬 또는 Vercel 도메인)을 사용한다.
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE_NAME,
    images: [THUMBNAIL],
  },
  twitter: {
    card: "summary_large_image",
    images: [THUMBNAIL],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <UserProvider>
          <FoldersProvider>
            <LinksProvider>{children}</LinksProvider>
          </FoldersProvider>
        </UserProvider>
      </body>
    </html>
  );
}
