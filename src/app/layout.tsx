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
  title: "3D Brain Glioma Segmentation using nnU-Net v2 & 3-DOF Manipulator Surgical Simulation",
  description: "An AI-powered pipeline for brain glioma segmentation using nnU-Net v2, 3D reconstruction & 3-DOF manipulator surgical simulation.",
  keywords: ["brain tumor", "glioma", "nnU-Net v2", "AI", "medical imaging", "3D reconstruction", "segmentation", "robotic arm", "surgical simulation"],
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
