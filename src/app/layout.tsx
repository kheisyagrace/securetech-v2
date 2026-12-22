import type { Metadata } from "next";
import { Newsreader, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import { Toaster } from "sonner";

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: "SecureTech Research Center | Defending Indonesia's Digital Frontier",
    template: "%s | SecureTech Research Center"
  },
  description: "Leading research center dedicated to advancing cybersecurity, network security, and digital innovation through cutting-edge research, collaborative partnerships, and scientific excellence.",
  keywords: ["cybersecurity research", "network security", "digital innovation", "research center", "scientific collaboration", "technology research", "security solutions"],
  authors: [{ name: "SecureTech Research Center" }],
  creator: "SecureTech Research Center",
  publisher: "SecureTech Research Center",
  icons: {
    icon: [
      { url: '/securetech_logo.webp' },
      { url: '/securetech_logo.webp', sizes: '32x32', type: 'image/webp' },
      { url: '/securetech_logo.webp', sizes: '16x16', type: 'image/webp' },
    ],
    apple: [
      { url: '/securetech_logo.webp' },
    ],
    shortcut: ['/securetech_logo.webp'],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://securetech.edu",
    siteName: "SecureTech Research Center",
    title: "SecureTech Research Center | Defending Indonesia's Digital Frontier",
    description: "Leading research center dedicated to advancing cybersecurity, network security, and digital innovation through cutting-edge research and collaboration.",
    images: [
      {
        url: '/securetech_logo.webp',
        width: 1200,
        height: 630,
        alt: 'SecureTech Research Center Logo',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SecureTech Research Center | Defending Indonesia's Digital Frontier",
    description: "Leading research center dedicated to advancing cybersecurity, network security, and digital innovation.",
    images: ['/securetech_logo.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${newsreader.variable} ${inter.variable} antialiased bg-[#eaf2f8]`}
      >
        <Navbar />
        <AnnouncementBar />
        <Toaster position="top-center" richColors />
        {children}
      </body>
    </html>
  );
}
