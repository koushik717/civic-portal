import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SkipLink from "@/components/layout/SkipLink";
import Header   from "@/components/layout/Header";
import Footer   from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://civic-portal.vercel.app";
const SITE_NAME = "Civic Portal — City of Riverside";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:  SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Your gateway to City of Riverside services, departments, and community resources.",
  openGraph: {
    type:      "website",
    siteName:  SITE_NAME,
    locale:    "en_US",
  },
  twitter: {
    card:    "summary_large_image",
    creator: "@CityofRiverside",
  },
  robots: {
    index:          true,
    follow:         true,
    googleBot: {
      index:                  true,
      follow:                 true,
      "max-video-preview":    -1,
      "max-image-preview":    "large",
      "max-snippet":          -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <SkipLink />
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
