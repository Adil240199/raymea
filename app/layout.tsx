import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://adil240199.github.io/aray_brochure";
const description =
  "An international-minded professional with experience across HR, education, quality control and administrative operations, exploring the intersection of business, finance and international development.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "RAYMEA — Building a future across borders, business and ideas",
  description,
  keywords: ["RAYMEA", "international business", "finance", "operations", "HR", "personal brand"],
  authors: [{ name: "RAYMEA" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "RAYMEA — Building a future across borders, business and ideas",
    description,
    siteName: "RAYMEA",
  },
  twitter: { card: "summary", title: "RAYMEA — Building a future across borders, business and ideas", description },
  icons: { icon: "/aray_brochure/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
