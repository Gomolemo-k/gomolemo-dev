import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CherryBlossomBg from "@/components/CherryBlossomBg";
import MouseFollower from "@/components/MouseFollower";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gomolemo Kgatitsoe | Full Stack Software Engineer",
  description:
    "Full Stack Software Engineer specialising in Next.js, React, TypeScript, and PostgreSQL. Building production grade SaaS platforms.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <CherryBlossomBg />
        <MouseFollower />
        {children}
      </body>
    </html>
  );
}
