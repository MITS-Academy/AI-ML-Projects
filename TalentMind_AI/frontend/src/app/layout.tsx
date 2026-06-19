import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TalentMind AI – Intelligent Resume Screening & Candidate Intelligence",
  description: "AI-powered recruitment platform for screening resumes, ranking candidates, and accelerating hiring with enterprise-grade intelligence.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
