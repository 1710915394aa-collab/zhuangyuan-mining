import type { Metadata, Viewport } from "next";
import { CookieConsent } from "@/components/cookie-consent";
import "./globals.css";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.zhongyuan-tech.shop"),
  title: {
    default: "Zhongyuan Technology | ASIC Miner Supplier & Hosting Service",
    template: "%s | Zhongyuan Technology"
  },
  description:
    "Professional ASIC miner supplier and mining hosting service for Antminer, Whatsminer, global shipping and quote-based procurement.",
  applicationName: "Zhongyuan Technology",
  authors: [{ name: "Zhongyuan Technology" }],
  creator: "Zhongyuan Technology",
  publisher: "Zhongyuan Technology",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" }
    ],
    apple: "/apple-touch-icon.png"
  },
  openGraph: {
    title: "Zhongyuan Technology | ASIC Miner Supplier & Hosting Service",
    description:
      "Professional ASIC miner supplier and mining hosting service for Antminer, Whatsminer, global shipping and quote-based procurement.",
    url: "https://www.zhongyuan-tech.shop",
    siteName: "Zhongyuan Technology",
    type: "website",
    images: [
      {
        url: "/images/mining-farm-hero.jpg",
        width: 1680,
        height: 945,
        alt: "Zhongyuan Technology ASIC mining website"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Zhongyuan Technology | ASIC Miner Supplier & Hosting Service",
    description:
      "Professional ASIC miner supplier and mining hosting service for Antminer, Whatsminer, global shipping and quote-based procurement.",
    images: ["/images/mining-farm-hero.jpg"]
  },
  verification: googleVerification
    ? {
        google: googleVerification
      }
    : undefined
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const trackingConfigured = Boolean(
    process.env.NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID ||
      process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ||
      process.env.NEXT_PUBLIC_META_PIXEL_ID ||
      process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID
  );

  return (
    <html lang="en">
      <body>
        {children}
        <CookieConsent trackingConfigured={trackingConfigured} />
      </body>
    </html>
  );
}
