import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "問題集 2｜氣體裝置工程溫習",
  description: "60 題氣體裝置工程問題，支援題目搜尋、隨機次序及逐題顯示答案。",
  openGraph: {
    title: "問題集 2｜氣體裝置工程溫習",
    description: "60 題｜隨機次序｜逐題睇答案",
    type: "website",
    locale: "zh_HK",
    url: "https://gas-quiz-set-2.taiwantaylor2025.chatgpt.site",
    images: [
      {
        url: "https://gas-quiz-set-2.taiwantaylor2025.chatgpt.site/og.png",
        width: 1536,
        height: 1024,
        alt: "問題集 2 氣體裝置工程溫習",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "問題集 2｜氣體裝置工程溫習",
    description: "60 題｜隨機次序｜逐題睇答案",
    images: ["https://gas-quiz-set-2.taiwantaylor2025.chatgpt.site/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#146ef5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-HK">
      <body>{children}</body>
    </html>
  );
}
