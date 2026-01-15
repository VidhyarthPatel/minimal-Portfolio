import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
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
  metadataBase: new URL("https://vidhyarth.me"),
  title: {
    default: "Vidhyarth Patel | Full Stack Developer & UI/UX Enthusiast",
    template: "%s | Vidhyarth Patel",
  },
  description: "Portfolio of Vidhyarth Patel, a Full Stack Developer specializing in React, Next.js, TypeScript, and modern web design. Building high-performance, aesthetic web applications.",
  keywords: ["Vidhyarth Patel", "Full Stack Developer", "Web Developer", "React Developer", "Next.js", "TypeScript", "Portfolio", "Frontend Engineer", "UI/UX Design"],
  authors: [{ name: "Vidhyarth Patel", url: "https://vidhyarth.me" }],
  creator: "Vidhyarth Patel",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vidhyarth.me",
    title: "Vidhyarth Patel | Full Stack Developer",
    description: "Explore the portfolio of Vidhyarth Patel, featuring modern web projects, skills in React & Next.js, and a passion for clean code and design.",
    siteName: "Vidhyarth Patel Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vidhyarth Patel - Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vidhyarth Patel | Full Stack Developer",
    description: "Full Stack Web Developer specializing in React, Next.js, and modern web technologies. Check out my latest work.",
    creator: "@Vidhyarthhhh",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://vidhyarth.me",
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
        <Analytics />
      </body>
    </html>
  );
}
