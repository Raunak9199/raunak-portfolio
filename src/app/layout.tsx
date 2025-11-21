// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raunak | Flutter & Android Developer",
  description:
    "Portfolio of Raunak (Amit 🔥) - Flutter, Jetpack Compose, Full-Stack Developer building real-time, scalable apps.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-950 text-slate-50 antialiased">{children}</body>
    </html>
  );
}
