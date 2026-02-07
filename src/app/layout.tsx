import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Dancing_Script } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CodeCanvas | Personal Tech Blog",
    template: "%s | CodeCanvas",
  },
  description: "A personal blog exploring technology, AI/ML, cybersecurity, entertainment, and random thoughts by Kanad Bajpai.",
  keywords: ["blog", "technology", "AI", "ML", "cybersecurity", "programming", "entertainment", "reviews"],
  authors: [{ name: "Kanad Bajpai" }],
  creator: "Kanad Bajpai",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "CodeCanvas",
    title: "CodeCanvas | Personal Tech Blog",
    description: "A personal blog exploring technology, AI/ML, cybersecurity, entertainment, and random thoughts.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeCanvas | Personal Tech Blog",
    description: "A personal blog exploring technology, AI/ML, cybersecurity, entertainment, and random thoughts.",
  },
  robots: {
    index: true,
    follow: true,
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
        className={`${inter.variable} ${jetbrainsMono.variable} ${dancingScript.variable} antialiased min-h-screen flex flex-col`}
      >
        <Providers>
          <Header />
          <main className="flex-1 grid-bg">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
