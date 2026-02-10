import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import BackToTop from "@/components/BackToTop";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Emmaculate Adiba | Student & Developer",
  description: "Personal portfolio of Emmaculate Weyamu Adiba - Dartmouth College student in Computer Science & Mathematics",
  openGraph: {
    title: "Emmaculate Adiba | Student & Developer",
    description: "Dartmouth College student studying CS & Math. Building software, teaching, and exploring tech.",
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
