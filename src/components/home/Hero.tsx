import Link from "next/link";
import Image from "next/image";
import {
  Scale,
  BookOpen,
  Target,
  Trophy,
  Users,
  ShieldCheck,
  Star,
  PlayCircle,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-violet-50 to-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: "Riya Law Academy",
            description:
              "Best online law coaching for LLB, LLM, Judiciary, CLAT PG, AIBE and UGC NET (Law) in India.",
            url: "https://riyalawacademy.com",
            telephone: "+91-XXXXXXXXXX",
            address: {
              "@type": "PostalAddress",
              addressLocality: "India",
              addressCountry: "IN",
            },
            offers: {
              "@type": "Offer",
              description: "Online law coaching courses",
            },
          }),
        }}
      />

      {/* Background Blur - Responsive */}
      <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-violet-200/40 blur-3xl sm:h-80 sm:w-80 md:h-96 md:w-96 lg:h-[450px] lg:w-[450px]" />
      <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-purple-200/40 blur-3xl sm:h-80 sm:w-80 md:h-96 md:w-96 lg:h-[450px] lg:w-[450px]" />

      {/* Main Content */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-14">
        <div className="grid items-start gap-8 sm:gap-12 lg:gap-16 lg:grid-cols-2">
          {/* LEFT COLUMN */}
          <div className="flex flex-col justify-start order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-100 bg-white px-3 py-1.5 shadow-md sm:px-4 sm:py-2 lg:px-5">
              <Scale size={16} className="text-violet-600 sm:size-[18px]" />
              <span className="text-xs font-medium text-gray-700 sm:text-sm">
                Premier Online Law Academy
              </span>
            </div>

            {/* H1 - কীওয়ার্ড রিচ */}
            <h1 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-5xl lg:mt-6 lg:text-6xl xl:text-7xl">
              Best Online Law Coaching for
              <br />
              <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                LLB, LLM & Judiciary
              </span>
            </h1>

            {/* H2 - কীওয়ার্ড রিচ */}
            <h2 className="mt-3 text-base font-semibold leading-relaxed text-gray-800 sm:text-lg md:text-xl lg:mt-5 lg:text-2xl">
              Online Coaching for LLB • LLM • LLM Entrance • Judiciary
              <br className="hidden sm:block" />
              UGC NET (Law) in India
            </h2>

            {/* Description */}
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base md:text-lg lg:mt-5">
              Learn from a globally experienced legal professional through
              interactive online classes, premium study materials, practical
              legal concepts, and updated preparation for <strong>LLB</strong>,{" "}
              <strong>LLM</strong>, <strong>LLM Entrance</strong>,{" "}
              <strong>Judiciary</strong>, and <strong>UGC NET (Law)</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:gap-4 lg:mt-7">
              <Link
                href="/admission"
                className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-center font-semibold text-white shadow-lg transition hover:scale-105 active:scale-95 sm:w-auto sm:px-8 sm:py-4"
              >
                Apply for Admission →
              </Link>

              <Link
                href="/free-demo"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 bg-white px-6 py-3 font-medium text-violet-700 shadow-sm transition hover:bg-violet-50 active:scale-95 sm:w-auto sm:px-8 sm:py-4"
              >
                <PlayCircle size={18} />
                Book Free Counselling
              </Link>
            </div>

            {/* Stats with Links */}
            <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4 lg:mt-10 lg:gap-5">
              <Link
                href="/courses"
                className="rounded-2xl border border-violet-100 bg-white p-3 shadow-md transition hover:shadow-lg sm:p-4 lg:p-5"
              >
                <h3 className="text-lg font-bold text-violet-700 sm:text-xl lg:text-2xl">10+</h3>
                <p className="mt-0.5 text-[10px] text-gray-500 sm:text-xs lg:mt-1 lg:text-sm">
                  Semesters
                </p>
              </Link>
              <Link
                href="/courses"
                className="rounded-2xl border border-violet-100 bg-white p-3 shadow-md transition hover:shadow-lg sm:p-4 lg:p-5"
              >
                <h3 className="text-lg font-bold text-violet-700 sm:text-xl lg:text-2xl">5</h3>
                <p className="mt-0.5 text-[10px] text-gray-500 sm:text-xs lg:mt-1 lg:text-sm">
                  Courses
                </p>
              </Link>
              <Link
                href="/about"
                className="rounded-2xl border border-violet-100 bg-white p-3 shadow-md transition hover:shadow-lg sm:p-4 lg:p-5"
              >
                <h3 className="text-lg font-bold text-violet-700 sm:text-xl lg:text-2xl">Online</h3>
                <p className="mt-0.5 text-[10px] text-gray-500 sm:text-xs lg:mt-1 lg:text-sm">
                  Learning
                </p>
              </Link>
            </div>

            {/* Features List with H3 */}
            <div className="mt-5 flex flex-wrap gap-3 sm:gap-4 lg:mt-8 lg:gap-6">
              <div className="flex items-center gap-1.5 text-xs text-gray-700 sm:text-sm">
                <ShieldCheck className="text-violet-600" size={16} />
                <h3 className="text-xs text-gray-700 sm:text-sm">Live Classes</h3>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-700 sm:text-sm">
                <BookOpen className="text-violet-600" size={16} />
                <h3 className="text-xs text-gray-700 sm:text-sm">Updated Study Material</h3>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-700 sm:text-sm">
                <Target className="text-violet-600" size={16} />
                <h3 className="text-xs text-gray-700 sm:text-sm">Concept-Based Learning</h3>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Image */}
          <div className="relative flex w-full justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-[400px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[720px] rounded-2xl sm:rounded-[32px] lg:rounded-[40px] border border-violet-100 bg-white p-3 sm:p-4 md:p-5 lg:p-6 shadow-2xl">
  <Image
    src="/s2.png"
    alt="Best online law coaching for LLB, LLM, Judiciary and UGC NET Law in India - Riya Law Academy"
    width={900}
    height={1000}
    priority
    className="relative z-10 h-[300px] w-full rounded-xl object-cover shadow-[0_10px_30px_rgba(0,0,0,0.1)] sm:h-[420px] sm:rounded-2xl md:h-[550px] lg:h-[700px] lg:rounded-[32px] xl:h-[900px]"
  />


              {/* Badges */}
              <div className="absolute left-2 top-2 z-20 flex items-center gap-1.5 rounded-xl bg-white px-2 py-1.5 shadow-lg sm:left-3 sm:top-3 sm:gap-2 sm:rounded-2xl sm:px-3 sm:py-2 md:left-4 md:top-4 lg:left-6 lg:top-6 lg:gap-3 lg:px-4 lg:py-3">
                <Trophy size={14} className="text-yellow-500 sm:size-[18px] md:size-[20px] lg:size-[24px]" />
                <div>
                  <h4 className="text-[10px] font-semibold text-gray-900 sm:text-xs md:text-sm lg:text-base">
                    Updated Syllabus
                  </h4>
                  <p className="text-[8px] text-gray-500 sm:text-[10px] md:text-xs lg:text-sm">
                    BNS • BNSS • BSA
                  </p>
                </div>
              </div>

              <div className="absolute bottom-2 right-2 z-20 flex items-center gap-1.5 rounded-xl bg-white px-2 py-1.5 shadow-lg sm:bottom-3 sm:right-3 sm:gap-2 sm:rounded-2xl sm:px-3 sm:py-2 md:bottom-4 md:right-4 lg:bottom-6 lg:right-6 lg:gap-3 lg:px-4 lg:py-3">
                <Users size={14} className="text-violet-600 sm:size-[18px] md:size-[20px] lg:size-[24px]" />
                <div>
                  <h4 className="text-[10px] font-semibold text-gray-900 sm:text-xs md:text-sm lg:text-base">
                    Online Learning
                  </h4>
                  <p className="text-[8px] text-gray-500 sm:text-[10px] md:text-xs lg:text-sm">
                    Live + Recorded
                  </p>
                </div>
              </div>
            </div>

            {/* Rating Card */}
            <div className="absolute -bottom-2 -left-2 z-30 rounded-xl border border-violet-100 bg-white p-2 shadow-lg sm:-bottom-3 sm:-left-3 sm:rounded-2xl sm:p-3 md:-bottom-4 md:-left-4 lg:-left-8 lg:p-4">
              <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2">
                <Star
                  size={14}
                  className="fill-yellow-400 text-yellow-400 sm:size-[16px] md:size-[18px] lg:size-[20px]"
                />
                <span className="text-xs font-bold text-gray-900 sm:text-sm md:text-base">
                  Expert
                </span>
              </div>
              <p className="mt-0.5 text-[8px] text-gray-500 sm:text-[10px] md:text-xs lg:mt-1 lg:text-sm">
                Mentorship
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}