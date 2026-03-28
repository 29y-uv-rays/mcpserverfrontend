import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MathMind AI — Instant Math Solutions",
  description:
    "Upload a screenshot of any math problem or type your question to get clear, step-by-step AI explanations.",
  keywords: ["math", "AI", "tutor", "solver", "homework", "calculus", "algebra"],
  openGraph: {
    title: "MathMind AI — Instant Math Solutions",
    description:
      "Upload a screenshot of any math problem or type your question to get clear, step-by-step AI explanations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-text-primary" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
