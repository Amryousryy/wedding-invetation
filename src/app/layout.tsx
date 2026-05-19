import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default:
      "Digital Wedding Invitation Builder | RSVP, Gallery, Maps & WhatsApp Sharing",
    template: "%s | Wedding Invitation Builder",
  },
  description:
    "Create a beautiful digital wedding or engagement invitation with RSVP tracking, photo gallery, Google Maps, countdown timer, and WhatsApp sharing. Private link, no app needed, ready in 24 hours.",
  openGraph: {
    title: "Digital Wedding Invitation Builder",
    description:
      "Create a stunning digital invitation for your wedding or engagement. Share via private link. Guests RSVP, view photos, and save the date.",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://wedding-invitation-builder.vercel.app",
    siteName: "Wedding Invitation Builder",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Wedding Invitation Builder",
    description:
      "Create a beautiful digital wedding invitation with RSVP, gallery, maps, and WhatsApp sharing. Ready in 24 hours.",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
