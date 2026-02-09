import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import BackToTop from "@/components/BackToTop";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Emmaculate Adiba | Software Engineer",
  description: "Personal portfolio of Emmaculate Weyamu Adiba - Software Engineer & Dartmouth College student",
  openGraph: {
    title: "Emmaculate Adiba | Software Engineer",
    description: "Software Engineer & Dartmouth College student. Building exceptional software with React, TypeScript, and more.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="antialiased min-h-screen">
        <Header />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
