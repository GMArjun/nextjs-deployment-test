import React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  fallback: ["sans-serif"],
});

export const metadata: Metadata = {
  title: "Document Upload Portal - SME Onboarding",
  description: "Upload your documents for SME onboarding process",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-gxs-eggplant-500">
      <body className={`${inter.className}`}>{children}</body>
    </html>
  );
}
