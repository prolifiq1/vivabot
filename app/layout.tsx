import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VivaBot — AI Viva Examiner",
  description: "Practice your dissertation or thesis defense with an AI examiner. Upload your report, face realistic probing questions, and walk in confident.",
  openGraph: {
    title: "VivaBot — AI Viva Examiner",
    description: "Practice your dissertation defense with an AI examiner.",
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
