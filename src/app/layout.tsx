import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Animo — Share Your Mood. Find Your People.",
  description:
    "A social mood discovery platform where you share your vibe and connect with people worldwide who feel the same way. Real-time global mood map, trending feelings, and mood matching.",
  keywords: [
    "mood",
    "social",
    "animo",
    "vibe",
    "feelings",
    "global",
    "mood map",
    "social media",
    "mood tracking",
  ],
  openGraph: {
    title: "Animo — Share Your Mood. Find Your People.",
    description:
      "Share your vibe and connect with people worldwide who feel the same way.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <div className="animated-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
