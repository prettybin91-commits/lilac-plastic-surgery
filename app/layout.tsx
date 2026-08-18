import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "라일락성형외과 | 나답게, 더 또렷하게",
  description: "눈·코·리프팅을 중심으로 자연스러운 균형을 설계하는 라일락성형외과입니다.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
