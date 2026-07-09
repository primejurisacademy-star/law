import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import WhatsappButton from "@/components/common/WhatsappButton";
import CallButton from "@/components/common/CallButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://riyalawacademy.com"), // নিজের Domain দিন

  title: {
    default: "Riya Law Academy",
    template: "%s | Riya Law Academy",
  },

  description:
    "Riya Law Academy provides online coaching for LLB, LLM, Judiciary, CLAT PG, AIBE and UGC NET (Law) with expert faculty, live classes and study materials.",

  keywords: [
    "Riya Law Academy",
    "LLB Online Coaching",
    "LLM Coaching",
    "Judiciary Coaching",
    "CLAT PG Coaching",
    "AIBE Coaching",
    "UGC NET Law",
    "Online Law Coaching India",
    "Law Entrance Coaching",
    "Law Notes",
    "Law Classes",
  ],

  authors: [
    {
      name: "Riya Law Academy",
    },
  ],

  creator: "Riya Law Academy",
  publisher: "Riya Law Academy",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://riyalawacademy.com",
    siteName: "Riya Law Academy",
    title: "Riya Law Academy",
    description:
      "Online coaching for LLB, LLM, Judiciary, CLAT PG, AIBE and UGC NET (Law).",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Riya Law Academy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Riya Law Academy",
    description:
      "Online coaching for LLB, LLM, Judiciary, CLAT PG, AIBE and UGC NET (Law).",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <CallButton />
        <WhatsappButton />
        <Footer />
      </body>
    </html>
  );
}