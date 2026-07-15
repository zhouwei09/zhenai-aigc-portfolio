import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIGC 视觉设计作品集 · 珍爱网专项",
  description: "面向珍爱网视觉设计岗位的 AIGC 品牌海报与影像作品集。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
