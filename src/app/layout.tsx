import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "RVA Snow Removal | 24/7 Emergency Snow Plowing Richmond VA",
  description:
    "Richmond VA's trusted snow removal service. 24/7 emergency plowing, commercial & residential snow removal, de-icing, and seasonal contracts.",
  keywords: [
    "snow removal",
    "snow plowing",
    "Richmond VA",
    "emergency snow removal",
    "commercial snow removal",
    "de-icing",
  ],
  authors: [{ name: "RVA Snow Removal" }],
  openGraph: {
    title: "RVA Snow Removal | 24/7 Emergency Snow Plowing Richmond VA",
    description:
      "Richmond VA's trusted 24/7 emergency snow removal and plowing service",
    type: "website",
    locale: "en_US",
    siteName: "RVA Snow Removal",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
