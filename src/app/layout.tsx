import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-geist-sans"
});

export const metadata: Metadata = {
  title: "LogoForge — The Most Advanced AI Logo Maker",
  description: "Create a unique, professional logo for your business with AI. Get a complete brand kit including business cards, social media graphics, and more.",
  keywords: ["AI logo maker", "logo generator", "brand identity", "logo design", "business logo"],
  openGraph: {
    title: "LogoForge — The Most Advanced AI Logo Maker",
    description: "Create a unique, professional logo for your business with AI.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LogoForge — The Most Advanced AI Logo Maker",
    description: "Create a unique, professional logo for your business with AI.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
