import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 생선가게 | 오늘 식탁에, 바다의 맛을",
  description: "생선과 해산물을 편하게 둘러보고 우리 집 식탁에 어울리는 한 끼를 찾아보세요.",
  openGraph: {
    title: "AI 생선가게",
    description: "오늘 식탁에, 바다의 맛을.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
