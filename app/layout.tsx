import type { Metadata } from "next";
import { Geist, Orbitron } from "next/font/google";
import { CursorRipple } from "@/components/ui/CursorRipple";
import { CursorTrail } from "@/components/ui/CursorTrail";
import { SamuraiScrollWidget } from "@/components/ui/SamuraiScrollWidget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Orbitron({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "Enock Agwera — Senior Full-Stack Engineer",
  description:
    "Portfolio of Enock Agwera, a Senior Full-Stack Engineer specializing in React, Next.js, Angular, TypeScript, and Node.js — with a focus on digital banking and lending platforms.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body suppressHydrationWarning>
        {children}
        <CursorRipple />
        <CursorTrail />
        <SamuraiScrollWidget />
      </body>
    </html>
  );
}
