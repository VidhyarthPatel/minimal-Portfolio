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
  metadataBase: new URL("https://vidhyarth.dev"),
  title: {
    default: "Vidhyarth Patel - Full Stack Developer",
    template: "%s | Vidhyarth Patel",
  },
  description: "Full Stack Web Developer specializing in React, Next.js, TypeScript, Node.js, and modern web technologies. View my portfolio and projects.",
  keywords: ["Vidhyarth Patel", "Full Stack Developer", "Web Developer", "React Developer", "Next.js", "TypeScript", "Portfolio"],
  authors: [{ name: "Vidhyarth Patel" }],
  creator: "Vidhyarth Patel",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vidhyarth.dev",
    title: "Vidhyarth Patel - Full Stack Developer",
    description: "Full Stack Web Developer specializing in React, Next.js, TypeScript, Node.js, and modern web technologies.",
    siteName: "Vidhyarth Patel Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vidhyarth Patel - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vidhyarth Patel - Full Stack Developer",
    description: "Full Stack Web Developer specializing in React, Next.js, TypeScript, Node.js, and modern web technologies.",
    creator: "@vidhyarth", // Replace with actual handle if known, or remove
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import { ThemeProvider } from "@/components/themeProvider";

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
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
