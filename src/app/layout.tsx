import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { RoleSwitcher } from "../components/role-switcher";
import { RoleNav } from "../components/role-nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BlockVote",
  description: "Research-grade decentralized election platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="sticky top-0 z-10 border-b border-[--color-border] bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm dark:bg-black/60">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="font-bold text-[--color-primary]">
              BlockVote
            </Link>
            <div className="hidden md:block">
              <RoleNav />
            </div>
            <RoleSwitcher />
          </div>
        </header>
        <main className="mx-auto max-w-6xl p-4">
          <div className="mx-auto grid gap-4">{children}</div>
        </main>
      </body>
    </html>
  );
}
