
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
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
  metadataBase: new URL("https://www.telosfinanceconsolidation.co.za"),
  title: {
    default: "TELOS Finance and Consolidation | Restoring Your God-Given Purpose",
    template: "%s | TELOS Finance and Consolidation",
  },
  description:
    "TELOS Finance and Consolidation helps individuals, families and business owners explore finance, debt settlement and consolidation options.",
  applicationName: "TELOS Finance and Consolidation",
  keywords: [
    "TELOS Finance",
    "Finance and Consolidation",
    "Vehicle Finance",
    "Home Finance",
    "Debt Consolidation",
    "Business Funding",
    "Johannesburg",
    "South Africa",
  ],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "TELOS Finance and Consolidation",
    title: "TELOS Finance and Consolidation",
    description: "Restoring your God-given purpose.",
    url: "https://www.telosfinanceconsolidation.co.za",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en-ZA"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="flex min-h-screen flex-col antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
