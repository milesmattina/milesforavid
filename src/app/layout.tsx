import type { Metadata } from "next";
import { Antonio, DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const antonio = Antonio({ subsets: ["latin"], variable: "--font-antonio", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://milesforavid.vercel.app"),
  icons: { icon: "/favicon.svg", apple: "/apple-icon.png" },
  title: { default: "Miles Mattina for Avid Apparel", template: "%s | Miles Mattina for Avid Apparel" },
  description: "An independent, interactive application from Miles Mattina for the Business Development Representative role at Avid Apparel.",
  openGraph: {
    title: "Miles Mattina for Avid Apparel",
    description: "Who is this guy? A custom hello, a sample pouch, and the receipts.",
    type: "website",
    images: [{ url: "/social-preview.png", width: 1200, height: 630, alt: "Miles Mattina for Avid Apparel — Who is this guy?" }],
  },
  twitter: { card: "summary_large_image", images: ["/social-preview.png"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${dmSans.variable} ${antonio.variable} min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}
