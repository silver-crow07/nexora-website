import type { Metadata } from "next";
import "./globals.css";

import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "NEXORA | Premium Digital Experiences",
  description:
    "NEXORA builds premium websites, digital products, and scalable online experiences.",
  keywords: [
    "NEXORA",
    "Web Development",
    "UI UX",
    "Digital Agency",
  ],
  openGraph: {
    title: "NEXORA",
    description:
      "Premium Digital Experiences",
    url: "https://nexora.com",
    siteName: "NEXORA",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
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
        className={`${inter.variable} ${spaceGrotesk.variable} bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}