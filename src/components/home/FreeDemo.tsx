
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Video, Play, Clock } from "lucide-react";

const demoClasses = [
  {
    title: "How to Start Law Entrance Preparation | Complete Beginner's Guide Step By Step",
    slug: "how-to-start-law-entrance-preparation",
    video: "https://www.youtube.com/embed/8_Ke__1yTNQ",
    videoId: "8_Ke__1yTNQ",
    category: "Preparation Guide",
    date: "15 July 2026",
    duration: "18:30",
    description: "Complete guide on how to start your law entrance preparations for LLB, LLM and Judiciary exams. Step by step strategy for beginners.",
  },
  {
    title: "Career Options After LLB in 2026 🔥 | Best Jobs & Courses After Law Degree Explained Clearly",
    slug: "career-options-after-llb-2026",
    video: "https://www.youtube.com/embed/V__fItxCV7o",
    videoId: "V__fItxCV7o",
    category: "Career Guide",
    date: "10 July 2026",
    duration: "15:45",
    description: "Explore various career options after LLB in 2026 including corporate law, litigation, judiciary, and more.",
  },
  {
    title: "New Criminal Laws 2026 Explained in Bengali | BNS, BNSS, BSA in Simple Words",
    slug: "new-criminal-laws-2026-explained",
    video: "https://www.youtube.com/embed/ODthuqCd2UQ",
    videoId: "ODthuqCd2UQ",
    category: "Legal Updates",
    date: "5 July 2026",
    duration: "22:20",
   description: "Detailed explanation of new criminal laws 2026 - BNS, BNSS and BSA in simple Bengali language for LLB, LLM and Judiciary preparation.",
   
  },
];

export default function FreeDemo() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-violet-50 to-white py-10">
      {/* Schema Markup - VideoObject */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "itemListElement": demoClasses.map((demo, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "VideoObject",
                "name": demo.title,
                "description": demo.description,
                "thumbnailUrl": `https://img.youtube.com/vi/${demo.videoId}/hqdefault.jpg`,
                "embedUrl": demo.video,
                "uploadDate": new Date().toISOString().split('T')[0],
                "duration": `PT${demo.duration.replace(':', 'M')}S`,
                "publisher": {
                  "@type": "EducationalOrganization",
                  "name": "Riya Law Academy"
                }
              }
            }))
          })
        }}
      />

      {/* Background Glow */}
      <div className="absolute -top-20 left-0 h-72 w-72 rounded-full bg-violet-200/40 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-200/40 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-5 py-2 text-sm font-semibold text-violet-700">
            <Video size={15} />
            Free Demo Classes
          </span>

          <h2 className="mt-6 text-4xl font-bold text-gray-900 lg:text-5xl">
            Free Demo Classes for{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Online Law Coaching
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Watch our free demo lectures for <strong>LLB</strong>, <strong>LLM</strong>,{" "}
            <strong>Judiciary</strong>, and <strong>UGC NET (Law)</strong> coaching. 
            Discover our expert faculty, interactive teaching methods, and exam-oriented 
            preparation from India's best online law academy.
          </p>
        </div>

        {/* Video Cards */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {demoClasses.map((demo) => (
            <VideoCard key={demo.slug} demo={demo} />
          ))}
        </div>
      </div>
    </section>
  );
}

// VideoCard Component
function VideoCard({ demo }: { demo: any }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="group overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="relative aspect-video overflow-hidden bg-violet-900/10">
        {!isPlaying ? (
          <>
            <Image
              src={`https://img.youtube.com/vi/${demo.videoId}/hqdefault.jpg`}
              alt={`${demo.title} - Free Demo Class for Law Coaching`}
              fill
              className="object-cover transition duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={false}
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
            
            {/* Category Badge */}
            <span className="absolute left-3 top-3 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">
              {demo.category}
            </span>

            {/* Duration Badge */}
            <span className="absolute right-3 bottom-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              <Clock size={12} className="inline mr-1" />
              {demo.duration}
            </span>

            {/* Play Button */}
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center"
              aria-label={`Play ${demo.title}`}
            >
              <div className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 p-5 text-white shadow-2xl transition hover:scale-110">
                <Play size={32} fill="currentColor" className="ml-1" />
              </div>
            </button>
          </>
        ) : (
          <iframe
            className="h-full w-full"
            src={`${demo.video}?autoplay=1&rel=0&modestbranding=1`}
            title={demo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-violet-600 transition">
          {demo.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-gray-600">
          {demo.description}
        </p>

      </div>
    </div>
  );
}