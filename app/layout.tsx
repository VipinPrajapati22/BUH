import type { Metadata } from "next";
import { Inter, Oswald, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cormorant",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://bhagwatiuniformhouse.com"),
  title: {
    default: "Bhagwati Uniform House | Premium Uniform Manufacturer India",
    template: "%s | Bhagwati Uniform House"
  },
  description:
    "Premium Indian uniform manufacturer for schools, corporates, hospitals, industrial teams, hospitality businesses, and security services.",
  keywords: [
    "Uniform Manufacturer India",
    "School Uniform Supplier",
    "Corporate Uniform Manufacturer",
    "Hospital Uniform Manufacturer",
    "Industrial Uniform Supplier"
  ],
  icons: {
    icon: [
      { url: "/favicon_io/favicon.ico", sizes: "any" },
      { url: "/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" }
    ],
    apple: { url: "/favicon_io/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
  },
  manifest: "/favicon_io/site.webmanifest",
  openGraph: {
    title: "Bhagwati Uniform House",
    description: "Custom bulk uniforms crafted with Indian manufacturing excellence.",
    url: "/",
    siteName: "Bhagwati Uniform House",
    images: [{ url: "/images/hero-reference.png", width: 1600, height: 900 }],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhagwati Uniform House",
    description: "Premium custom uniform manufacturing in India.",
    images: ["/images/hero-reference.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${oswald.variable} ${cormorant.variable}`}>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
