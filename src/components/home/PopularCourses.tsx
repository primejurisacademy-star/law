import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

const courses = [
  {
    title: "Best LLB Online Coaching",
    slug: "llb-exam",
    badge: "Exam",
    description:
      "Complete LLB exam preparation with subject-wise modules, previous year papers, mock tests, and expert guidance for university and competitive exams. Join India's best online LLB coaching.",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "LLM Exam Preparation",
    slug: "llm-exam",
    badge: "Exam",
    description:
      "Focused LLM exam coaching covering Constitutional Law, Jurisprudence, International Law, and more with intensive practice and revision for top ranks.",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "LLM Entrance Coaching",
    slug: "llm-entrance",
    badge: "Course",
    description:
      "Advanced LLM entrance preparation with topic-wise classes, entrance-specific mock tests, previous papers, and personalised mentorship for 2026 admission.",
    image:
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function PopularCourses() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-violet-50 to-white py-10">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "itemListElement": courses.map((course, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "Course",
                "name": course.title,
                "description": course.description,
                "provider": {
                  "@type": "EducationalOrganization",
                  "name": "Riya Law Academy"
                },
                "url": `https://riyalawacademy.com/courses/${course.slug}`
              }
            }))
          })
        }}
      />

      <div className="absolute -top-20 left-0 h-72 w-72 rounded-full bg-violet-200/40 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-200/40 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-5 py-2 text-sm font-semibold text-violet-700">
            <BookOpen size={14} />
            Our Popular Programs
          </span>
          
          <h2 className="mt-6 text-4xl font-bold text-gray-900 lg:text-5xl">
            Popular Online Law Coaching Courses for{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              LLB, LLM & Judiciary
            </span>
          </h2>
          
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Explore our best online law coaching courses for <strong>LLB</strong>,{" "}
            <strong>LLM</strong>, <strong>LLM Entrance</strong>,{" "}
            <strong>Judiciary</strong>, and <strong>UGC NET (Law)</strong> with 
            live classes and expert faculty.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.slug}
              href={`/courses/${course.slug}`}
              className="group block overflow-hidden rounded-[28px] border border-violet-100 bg-white shadow-xl transition hover:-translate-y-3 hover:shadow-2xl"
            >
              {/* IMAGE */}
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={course.image}
                  alt={`${course.title} - Riya Law Academy`}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                {/* BADGE */}
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-purple-700">
                  {course.badge}
                </span>
              </div>

              {/* CONTENT */}
              <div className="p-7">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-violet-600 transition">
                  {course.title}
                </h3>
                <p className="mt-3 text-gray-600">{course.description}</p>
                
                {/* Learn More Link inside card */}
                <div className="mt-4 flex items-center gap-2 text-violet-600 font-semibold group-hover:gap-3 transition-all">
                  Learn More
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/courses"
            className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 px-8 py-4 font-semibold text-white shadow-xl transition hover:scale-105"
          >
            View All Courses
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}