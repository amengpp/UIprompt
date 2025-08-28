import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "🤖AI设计Prompt集合 - 专业的产品经理与UI设计师AI工具库",
    template: "%s | AI设计Prompt集合"
  },
  description: "专为产品经理和UI设计师打造的AI设计工具集，通过高质量的Prompt提升设计效率和创作质量。从原型设计到用户研究，从视觉设计到产品策略，找到最适合您的专业提示语。",
  keywords: [
    "AI Prompt", "UI设计", "产品经理", "设计工具", "人工智能", "提示语", 
    "原型设计", "用户体验", "视觉设计", "产品策略", "设计系统", "交互设计"
  ],
  authors: [{ name: "AI设计Prompt集合" }],
  creator: "AI设计Prompt集合",
  publisher: "AI设计Prompt集合",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "🤖AI设计Prompt集合 - 专业的产品经理与UI设计师AI工具库",
    description: "专为产品经理和UI设计师打造的AI设计工具集，通过高质量的Prompt提升设计效率和创作质量。",
    url: "https://ui-prompt-2.vercel.app",
    siteName: "AI设计Prompt集合",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AI设计Prompt集合 - 专业设计工具",
      },
    ],
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "🤖AI设计Prompt集合 - 专业的产品经理与UI设计师AI工具库",
    description: "专为产品经理和UI设计师打造的AI设计工具集，通过高质量的Prompt提升设计效率和创作质量。",
    images: ["/images/og-image.jpg"],
    creator: "@AIDesignPrompts",
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
