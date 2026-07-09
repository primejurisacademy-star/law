"use client";

import Image from "next/image";
import Link from "next/link";
import { Award, Briefcase, BookOpen, ArrowRight, Users, Clock, Star, GraduationCap } from "lucide-react";

const faculty = {
  name: "Riya Talukdar",
  role: "LLB, LLM Expert Faculty",
  description:
    "The driving force behind India's best online law coaching academy is a highly accomplished legal professional bringing global expertise and real-world insights directly to your screens. With 15+ years of experience in LLB, LLM, and Judiciary preparation, she ensures concept clarity and exam success.",
  experience: "USA Corporate Lawyer",
  specialization: "Alliance University Guest Lecturer",
  achievement: "Court Practice Experience",
  students: "5000+",
  experienceYears: "15+",
};

const features = [
  {
    icon: Briefcase,
    label: "USA Corporate Lawyer for Law Coaching",
    desc: "Rich experience in handling corporate law and international legal frameworks, helping students understand practical legal concepts for LLB and LLM exams.",
  },
  {
    icon: GraduationCap,
    label: "Alliance University Guest Lecturer in Law",
    desc: "Proven academic excellence, mentoring future legal minds at a premier Indian university with updated curriculum for Judiciary and UGC NET (Law).",
  },
  {
    icon: Award,
    label: "Court Practice Experience for Judiciary",
    desc: "Extensive courtroom experience to make complex laws practical and easy to learn for LLB, LLM and Judiciary exam preparation.",
  },
];

export default function Faculty() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 py-8 sm:py-10 lg:py-16">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Riya Talukdar",
            "jobTitle": "Law Faculty & Mentor",
            "worksFor": {
              "@type": "EducationalOrganization",
              "name": "Riya Law Academy"
            },
            "description": "Experienced law faculty for LLB, LLM, Judiciary and UGC NET (Law) coaching with 15+ years of experience.",
            "knowsAbout": ["LLB", "LLM", "Judiciary", "CLAT PG", "UGC NET Law"],
            "alumniOf": {
              "@type": "EducationalOrganization",
              "name": "Alliance University"
            },
            "hasCredential": {
              "@type": "EducationalOccupationalCredential",
              "name": "LLB, LLM"
            }
          })
        }}
      />

      {/* Background Glow */}
      <div className="absolute -top-32 -left-20 h-56 w-56 rounded-full bg-violet-300/30 blur-[100px] sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96 lg:blur-[140px]" />
      <div className="absolute -bottom-20 right-0 h-56 w-56 rounded-full bg-fuchsia-300/30 blur-[100px] sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-[450px] lg:w-[450px] lg:blur-[170px]" />
      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-200/20 blur-[80px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <header className="mb-8 text-center sm:mb-10 lg:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1.5 text-xs font-semibold text-violet-700 sm:px-5 sm:py-2 sm:text-sm">
            <Star size={14} className="sm:size-[16px]" />
            Meet Our Mentor
          </span>

          <h1 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl lg:mt-6 lg:text-5xl xl:text-6xl">
            Meet Our Law Faculty Mentor:{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Riya Talukdar
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-600 sm:text-base md:mt-4 md:text-lg lg:mt-5">
            Qualifications: <strong className="text-violet-700">LLB, LLM</strong> 
            {" "}| <strong className="text-violet-700">15+ Years</strong> Experience
          </p>
        </header>

        {/* MAIN CARD */}
        <div className="grid items-center gap-8 rounded-[28px] border border-white/60 bg-white/70 p-4 backdrop-blur-xl shadow-[0_20px_60px_rgba(109,40,217,0.12)] sm:gap-10 sm:rounded-[32px] sm:p-6 lg:grid-cols-2 lg:gap-14 lg:rounded-[40px] lg:p-8 xl:p-12">
          {/* IMAGE COLUMN */}
          <div className="relative">
           <div className="relative h-[550px] w-full overflow-hidden rounded-2xl sm:h-[650px] sm:rounded-3xl md:h-[720px] lg:h-[820px] xl:h-[920px] group">
  <Image
    src="/Riya.png"
    alt="Riya Talukdar - Best Law Faculty for LLB, LLM and Judiciary Online Coaching"
    fill
    priority
    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
    className="object-cover object-top transition duration-700 group-hover:scale-105"
  />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

              {/* Badges */}
              <div className="absolute bottom-3 left-3 rounded-xl bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm sm:bottom-4 sm:left-4 sm:rounded-2xl sm:px-4 sm:py-3 md:bottom-5 md:left-5 lg:bottom-6 lg:left-6 xl:px-5 xl:py-4">
                <p className="text-lg font-bold text-violet-700 sm:text-xl md:text-2xl lg:text-3xl">
                  {faculty.experienceYears}
                </p>
                <p className="text-[10px] text-gray-600 sm:text-xs">
                  Years Experience
                </p>
              </div>

              <div className="absolute right-3 top-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-3 py-2 text-white shadow-lg sm:right-4 sm:top-4 sm:rounded-2xl sm:px-4 sm:py-3 md:right-5 md:top-5 lg:right-6 lg:top-6 xl:px-5 xl:py-4">
                <p className="text-lg font-bold sm:text-xl md:text-2xl lg:text-3xl">
                  {faculty.students}
                </p>
                <p className="text-[10px] sm:text-xs">Students</p>
              </div>

              <div className="absolute bottom-3 right-3 rounded-xl bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm sm:bottom-4 sm:right-4 sm:rounded-2xl sm:px-4 sm:py-3 md:bottom-5 md:right-5 lg:bottom-6 lg:right-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className="fill-yellow-400 text-yellow-400 sm:size-[14px] md:size-[16px]"
                    />
                  ))}
                </div>
                <p className="text-[10px] text-gray-600 sm:text-xs">Expert Rating</p>
              </div>
            </div>
          </div>

          {/* CONTENT COLUMN */}
          <div className="flex flex-col">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-violet-100 px-3 py-1.5 text-xs font-semibold text-violet-700 sm:px-4 sm:py-2 sm:text-sm">
              <Award size={14} className="sm:size-[16px]" />
              Senior Law Faculty
            </span>

            <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl lg:mt-4 lg:text-5xl">
              {faculty.name} - <span className="text-violet-600">Expert Law Faculty</span>
            </h2>

            <p className="mt-1 text-base font-semibold text-violet-600 sm:text-lg md:text-xl">
              {faculty.role}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base md:mt-4 lg:text-lg">
              {faculty.description}
            </p>

            {/* Features */}
            <div className="mt-4 space-y-3 sm:mt-5 sm:space-y-4 lg:mt-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="group flex items-start gap-3 rounded-xl border border-violet-50/50 bg-white/50 p-3 transition hover:border-violet-200 hover:bg-white/80 hover:shadow-md sm:gap-4 sm:p-4"
                  >
                    <div className="flex-shrink-0 rounded-full bg-violet-100 p-2 transition group-hover:bg-violet-200 sm:p-2.5">
                      <Icon
                        size={16}
                        className="text-violet-600 sm:size-[18px]"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                        {feature.label}
                      </h3>
                      <p className="text-xs text-gray-600 sm:text-sm">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Final Message */}
            <div className="mt-4 rounded-xl border-l-4 border-violet-500 bg-violet-50/50 p-3 sm:mt-5 sm:p-4 lg:mt-6">
              <p className="text-sm font-medium text-gray-800 sm:text-base">
                Learn from someone who has mastered the law globally, and give your{" "}
                <strong className="text-violet-700">LLB</strong>,{" "}
                <strong className="text-violet-700">LLM</strong>, or{" "}
                <strong className="text-violet-700">Judiciary</strong>{" "}
                preparation a world-class edge.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:gap-4 lg:mt-6">
              <Link
                href="/free-counselling"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-xl active:scale-95 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
              >
                Book Free Counselling
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/faculty"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 bg-white px-6 py-3.5 text-sm font-medium text-violet-700 transition hover:bg-violet-50 hover:shadow-md active:scale-95 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
              >
                <Users size={18} />
                Know More
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-violet-100 pt-4 sm:mt-5 sm:gap-6 sm:pt-5">
              <div className="flex items-center gap-2 text-xs text-gray-500 sm:text-sm">
                <Clock size={14} className="text-violet-600" />
                <span>Available for consultation</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 sm:text-sm">
                <BookOpen size={14} className="text-violet-600" />
                <span>Updated curriculum as per BNS, BNSS, BSA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}