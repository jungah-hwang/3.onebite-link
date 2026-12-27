export type Folder = { id: string; name: string; count: number };
export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description: string;
  folder: string;
  thumbnail?: string;
};

export const folders: Folder[] = [
  { id: "dev", name: "개발", count: 4 },
  { id: "design", name: "디자인", count: 3 },
  { id: "news", name: "뉴스", count: 2 },
  { id: "read", name: "나중에 읽기", count: 3 },
];

export const links: LinkItem[] = [
  { id: "1", title: "Next.js 공식 문서", url: "https://nextjs.org/docs", description: "App Router, 서버 컴포넌트 등 최신 가이드", folder: "개발" },
  { id: "2", title: "React 공식 문서", url: "https://react.dev", description: "React 19 레퍼런스와 튜토리얼", folder: "개발" },
  { id: "3", title: "Tailwind CSS", url: "https://tailwindcss.com", description: "유틸리티 퍼스트 CSS 프레임워크", folder: "디자인" },
  { id: "4", title: "MDN Web Docs", url: "https://developer.mozilla.org", description: "웹 표준 기술 문서 모음", folder: "개발" },
  { id: "5", title: "Figma", url: "https://figma.com", description: "협업 디자인 도구", folder: "디자인" },
  { id: "6", title: "Hacker News", url: "https://news.ycombinator.com", description: "개발자 뉴스 커뮤니티", folder: "뉴스" },
  { id: "7", title: "Dribbble", url: "https://dribbble.com", description: "디자인 영감 갤러리", folder: "디자인" },
  { id: "8", title: "web.dev", url: "https://web.dev", description: "웹 성능과 모범 사례", folder: "나중에 읽기" },
];
