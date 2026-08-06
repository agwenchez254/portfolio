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

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var theme = stored === "light" || stored === "dark" ? stored : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {children}
        <CursorRipple />
        <CursorTrail />
        <SamuraiScrollWidget />
      </body>
    </html>
  );
}
