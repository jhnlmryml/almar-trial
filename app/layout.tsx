import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const productionBase = (() => {
  if (!siteUrl) return undefined;

  let url: URL;
  try {
    url = new URL(siteUrl);
  } catch {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a valid HTTPS origin.");
  }

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a valid HTTPS origin.");
  }

  return url;
})();

const pageTitle = "Septic Services in Darlington, SC | CS Septic & Services";
const pageDescription =
  "CS Septic & Services helps South Carolina homeowners with septic repairs, new systems, drain fields, aerobic systems, pumps, and lift stations. Contact the Darlington-based team to discuss your needs.";

export const metadata: Metadata = {
  ...(productionBase
    ? {
        metadataBase: productionBase,
        alternates: { canonical: "/" },
      }
    : {}),
  title: pageTitle,
  description: pageDescription,
  robots: { index: false, follow: false },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    siteName: "CS Septic & Services",
    locale: "en_US",
    ...(productionBase
      ? {
          url: "/",
          images: [
            {
              url: "/images/CS-Septic-Truck.png",
              alt: "CS Septic & Services branded septic truck",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: productionBase ? "summary_large_image" : "summary",
    title: pageTitle,
    description: pageDescription,
    ...(productionBase
      ? { images: ["/images/CS-Septic-Truck.png"] }
      : {}),
  },
  icons: { icon: "/brand/cs-septic-logo-ink.png" },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#176b84",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} antialiased`}>
      <body className="min-h-screen bg-background font-sans text-foreground">{children}</body>
    </html>
  );
}
