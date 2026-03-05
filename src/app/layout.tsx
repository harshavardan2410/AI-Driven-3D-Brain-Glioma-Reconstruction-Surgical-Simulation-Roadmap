import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI-Driven 3D Brain Glioma Reconstruction",
  description: "An AI-powered pipeline for automated brain tumor analysis, 3D reconstruction, and surgical simulation.",
  keywords: ["brain tumor", "glioma", "AI", "medical imaging", "3D reconstruction", "segmentation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0f] text-white`}
      >
        <Providers>
          {/* Neural network background effect */}
          <div className="neural-bg" />
          <div className="neural-grid" />
          
          {children}
        </Providers>
      </body>
    </html>
  );
}
