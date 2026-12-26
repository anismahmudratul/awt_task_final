import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/custom_components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Product Inventory Dashboard",
  description: "Manage and browse your product inventory built with Next.js App Router.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense
          fallback={
            <nav
              style={{
                padding: "1rem",
                borderBottom: "1px solid var(--color-border)",
              }}
            >
              Product Inventory
            </nav>
          }
        >
          <Navbar />
        </Suspense>
        <main className="flex-1 w-full max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
