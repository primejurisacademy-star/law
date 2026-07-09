import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight, User } from "lucide-react";

const blogs = [
  {
    title: "How to Crack Judiciary Examination in First Attempt",
    slug: "how-to-crack-judiciary-examination-first-attempt",
    description: "Learn the preparation strategy, study plan, and expert tips to clear Judiciary exams confidently with online judiciary coaching.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop",
    date: "10 June 2026",
    author: "Riya Law Academy",
    category: "Judiciary",
  },
  {
    title: "Top 10 Books for CLAT PG Preparation",
    slug: "top-10-books-for-clat-pg-preparation",
    description: "A complete guide to the best books recommended by experienced mentors and toppers for CLAT PG and LLM entrance coaching.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop",
    date: "18 June 2026",
    author: "Riya Law Academy",
    category: "CLAT PG",
  },
  {
    title: "Career Opportunities After LLB in India",
    slug: "career-opportunities-after-llb",
    description: "Explore exciting career paths after completing your law degree and build a successful legal career with LLB coaching guidance.",
    image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1200&auto=format&fit=crop",
    date: "25 June 2026",
    author: "Riya Law Academy",
    category: "Career",
  },
];

export default function LatestBlogs() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-violet-50 to-white py-10">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "itemListElement": blogs.map((blog, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "BlogPosting",
                "headline": blog.title,
                "description": blog.description,
                "datePublished": blog.date,
                "author": {
                  "@type": "Organization",
                  "name": blog.author
                },
                "publisher": {
                  "@type": "Organization",
                  "name": "Riya Law Academy"
                },
                "mainEntityOfPage": {
                  "@type": "WebPage",
                  "@id": `https://riyalawacademy.com/blog/${blog.slug}`
                }
              }
            }))
          })
        }}
      />

      {/* Background */}
      <div className="absolute -top-20 left-0 h-72 w-72 rounded-full bg-violet-200 blur-[120px] opacity-40"></div>
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-200 blur-[120px] opacity-40"></div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center">
          <span className="inline-flex rounded-full bg-violet-100 px-5 py-2 text-sm font-semibold text-violet-700">
            Latest Blogs
          </span>

          <h2 className="mt-6 text-4xl font-bold text-gray-900 lg:text-5xl">
            Latest Law Blog for{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              LLB, LLM & Judiciary Preparation
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Stay updated with expert guidance, <strong>LLB exam preparation</strong> tips,{" "}
            <strong>LLM entrance</strong> strategies, <strong>Judiciary</strong> career advice, 
            and the latest legal education insights from India's best online law coaching experts.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {blogs.map((blog, index) => (
            <Link
              key={index}
              href={`/blog/${blog.slug}`}
              className="group block overflow-hidden rounded-[30px] border border-violet-100 bg-white shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={blog.image}
                  alt={`${blog.title} - Riya Law Academy Law Blog`}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <span className="absolute left-5 top-5 rounded-full bg-violet-600 px-4 py-2 text-xs font-semibold text-white">
                  {blog.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-7">
                {/* Meta */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center gap-2">
                    <Calendar size={15} />
                    {blog.date}
                  </span>

                  <span className="flex items-center gap-2">
                    <User size={15} />
                    {blog.author}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-gray-900 transition group-hover:text-violet-600">
                  {blog.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {blog.description}
                </p>

                {/* Read More Link */}
                <div className="mt-4 flex items-center gap-2 text-violet-600 font-semibold group-hover:gap-3 transition-all">
                  Read More
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 px-8 py-4 font-semibold text-white shadow-xl transition hover:scale-105"
          >
            View All Blogs
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}