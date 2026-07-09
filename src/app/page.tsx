import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PopularCourses from "@/components/home/PopularCourses";
import Faculty from "@/components/home/Faculty";
import Testimonials from "@/components/home/Testimonials";
import LatestBlogs from "@/components/home/LatestBlogs";
import FreeDemo from "@/components/home/FreeDemo";
import FAQ from "@/components/home/FAQ";
import ContactForm from "@/components/home/ContactForm";

export const metadata: Metadata = {
  title: "Best Online Law Coaching in India",

  description:
    "Join Riya Law Academy for online coaching in LLB, LLM, Judiciary, CLAT PG, AIBE and UGC NET (Law). Learn from expert faculty with live classes, mock tests and study materials.",

  keywords: [
    "Best Online Law Coaching",
    "LLB Online Coaching",
    "LLM Coaching",
    "Judiciary Coaching",
    "CLAT PG Coaching",
    "AIBE Coaching",
    "UGC NET Law",
    "Law Coaching India",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Best Online Law Coaching in India",
    description:
      "Join Riya Law Academy for online coaching in LLB, LLM, Judiciary, CLAT PG, AIBE and UGC NET (Law).",
    url: "/",
    type: "website",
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
    title: "Best Online Law Coaching in India",
    description:
      "Join Riya Law Academy for online coaching in LLB, LLM, Judiciary, CLAT PG, AIBE and UGC NET (Law).",
    images: ["/og-image.jpg"],
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <PopularCourses />
      <Faculty />
      <Testimonials />
      <LatestBlogs />
      <FreeDemo />
      <FAQ />
      <ContactForm />
    </>
  );
}