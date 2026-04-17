import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "FurnishedFinder Manager",
  description: "Manage your furnished rental properties",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex bg-[#0a0a0a] text-white font-[family-name:var(--font-geist)]" style={{colorScheme: "dark"}}>
        <Sidebar />
        <main className="flex-1 md:ml-56 min-h-screen pt-12 md:pt-0 pb-16 md:pb-0">{children}</main>
      </body>
    </html>
  );
}
