import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Jadwal Solat - Aplikasi Waktu Shalat",
  description: "Aplikasi jadwal solat dengan tampilan glassmorphism yang indah. Dilengkapi kompas kiblat dan reminder waktu shalat.",
  keywords: "jadwal solat, waktu shalat, kiblat, compass, islamic app",
  authors: [{ name: "Prayer Time App" }],
  themeColor: "#9c72ff",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
