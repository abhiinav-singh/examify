import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EXAMIFY — Semester 4 Examination Preparation Platform",
    template: "%s | EXAMIFY",
  },
  description:
    "Structured Semester 4 syllabus mapping, topic-wise MCQ practice, and university previous year question papers.",
  keywords: [
    "EXAMIFY",
    "Semester 4 exam preparation",
    "Sem 4 previous year papers",
    "Sem 4 MCQ practice",
    "DBMS",
    "Operating Systems",
    "Java OOP",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased selection:bg-blue-700 selection:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
