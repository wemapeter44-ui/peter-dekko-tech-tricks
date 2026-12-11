import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { site } from "@/config/site";

const siteUrl = site.url.replace(/\/$/, "");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070D",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL(siteUrl),
  applicationName: site.name,
  authors: [{ name: site.author }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "google6cfe20291e189093",
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=1", sizes: "any" },
      { url: "/icon-512.png?v=1", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=1",
    apple: "/apple-touch-icon.png?v=1",
  },
  openGraph: {
    title: site.name,
    description: site.description,
    url: siteUrl,
    siteName: site.name,
    type: "website",
    locale: "en_KE",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main
          id="main-content"
          tabIndex={-1}
          className="min-h-[70vh] outline-none"
        >
          {children}
        </main>

        {/* Extra bottom space on phones so the fixed WhatsApp button never covers footer text */}
        <div className="pb-24 sm:pb-0">
          <Footer />
        </div>

        <WhatsAppButton />
      </body>
    </html>
  );
}