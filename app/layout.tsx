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
  title: {
    template: "%s | Harsh Steel",
    default: "Harsh Steel | Premium Metal Fabrication & Alloys",
  },
  description: "Global manufacturer and exporter of high-grade Nickel Alloys, Stainless Steel, and Titanium components for critical industries. ISO 9001:2008 Certified.",
  keywords: ["Metal Fabrication", "Nickel Alloys", "Stainless Steel", "Titanium", "Industrial Components", "Harsh Steel"],
  authors: [{ name: "Harsh Steel" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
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
        {children}
      </body>
    </html>
  );
}
