import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

type Blog = {
  id: number;
  title: string;
  content: string;
  image?: string;
  category: string;
  status: string;
  created_at: string;
  updated_at: string;
  slug: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getBlogs(): Promise<Blog[]> {
  try {
    const res = await fetch(`${API_URL}/api/blogs?limit=50`, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Failed to fetch blogs:", res.status);
      return [];
    }

    const data: Blog[] = await res.json();
    return data.filter((blog) => blog.status === "Published");
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
}

export const metadata: Metadata = {
  title: "Blog | Riya Law Academy - Legal Knowledge Hub",
  description:
    "Read the latest law notes, current affairs, exam tips and career guidance from Riya Law Academy. Stay updated with judiciary preparation and legal insights.",
  keywords:
    "law blog, legal knowledge, judiciary preparation, law notes, current affairs, exam tips, career guide, legal education",
  authors: [{ name: "Riya Law Academy" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Blog | Riya Law Academy - Legal Knowledge Hub",
    description:
      "Legal Knowledge Hub - Law Notes, Current Affairs, Exam Tips & Career Guidance",
    type: "website",
    url: "https://riyalawacademy.com/blog",
    siteName: "Riya Law Academy",
    images: [
      {
        url: "https://riyalawacademy.com/og-blog.jpg",
        width: 1200,
        height: 630,
        alt: "Riya Law Academy Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Riya Law Academy",
    description: "Legal Knowledge Hub - Law Notes, Current Affairs, Exam Tips & Career Guidance",
    images: ["https://riyalawacademy.com/og-blog.jpg"],
    site: "@riyalawacademy",
    creator: "@riyalawacademy",
  },
  alternates: {
    canonical: "https://riyalawacademy.com/blog",
  },
  category: "Law, Judiciary, Legal Education",
  classification: "Legal Education Blog",
};

// ✅ Generate Complete JSON-LD for Blog Listing
const generateJsonLd = (blogs: Blog[]) => ({
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Riya Law Academy Blog",
  description:
    "Legal Knowledge Hub - Law Notes, Current Affairs, Exam Tips & Career Guidance",
  url: "https://riyalawacademy.com/blog",
  inLanguage: "en-US",
  isAccessibleForFree: true,
  about: {
    "@type": "Thing",
    name: "Legal Education and Judiciary Preparation",
  },
  author: {
    "@type": "Organization",
    name: "Riya Law Academy",
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: blogs.map((blog, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `https://riyalawacademy.com/blog/${blog.slug}`,
    })),
  },
  blogPost: blogs.map((blog) => ({
    "@type": "BlogPosting",
    headline: blog.title,
    url: `https://riyalawacademy.com/blog/${blog.slug}`,
    datePublished: blog.created_at,
    dateModified: blog.updated_at || blog.created_at,
    description: blog.content.replace(/<[^>]*>/g, "").substring(0, 200),
    image: blog.image || "",
    author: {
      "@type": "Person",
      name: "Riya Law Academy Team",
    },
    publisher: {
      "@type": "Organization",
      name: "Riya Law Academy",
    },
  })),
});

export default async function BlogPage() {
  const blogs = await getBlogs();
  const jsonLd = generateJsonLd(blogs);

  return (
    <>
      {/* ✅ JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ✅ Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://riyalawacademy.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Blog",
                item: "https://riyalawacademy.com/blog",
              },
            ],
          }),
        }}
      />

      <section className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-purple-100 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* ✅ Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-purple-600 transition-colors">
              Home
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-purple-700 font-medium">Blog</span>
          </nav>

          {/* Header */}
          <div className="mb-12 md:mb-16 text-center">
            <span className="inline-flex rounded-full bg-purple-100 px-4 py-1.5 md:px-5 md:py-2 text-xs md:text-sm font-semibold text-purple-700 shadow-sm">
              📚 Latest Blogs
            </span>
            <h1 className="mt-4 md:mt-6 text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
              Legal Knowledge Hub
            </h1>
            <p className="mx-auto mt-3 md:mt-5 max-w-2xl text-base md:text-lg text-slate-600 px-4">
              Stay updated with law notes, judiciary preparation, current
              affairs, exam strategies and career guidance.
            </p>
          </div>

          {blogs.length === 0 ? (
            <div className="py-16 md:py-20 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-purple-100 mb-4">
                <svg
                  className="w-10 h-10 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                  />
                </svg>
              </div>
              <p className="text-lg text-gray-500">No blogs available yet.</p>
              <p className="text-sm text-gray-400 mt-1">
                Check back later for new content.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:gap-8 lg:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <article key={blog.id}>
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl md:rounded-[30px] bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full"
                  >
                    {/* Image Container */}
                    <div className="relative h-56 sm:h-60 md:h-64 lg:h-72 overflow-hidden bg-purple-50">
                      <Image
                        src={
                          blog.image ||
                          "https://images.unsplash.com/photo-1521791136064-7986c0212926?w=1200"
                        }
                        alt={blog.title}
                        title={blog.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                        priority={false}
                      />

                      {/* Category Badge */}
                      <div className="absolute left-4 top-4">
                        <span className="inline-block rounded-full bg-white/90 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-purple-700 shadow-lg">
                          {blog.category
                            .replace("-", " ")
                            .replace(/\b\w/g, (l) => l.toUpperCase())}
                        </span>
                      </div>

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col flex-1 p-5 md:p-6 lg:p-7">
                      <div className="flex-1">
                        {/* Date */}
                        <div className="flex justify-end mb-2">
                          <div className="flex items-center gap-1.5 text-xs md:text-sm text-gray-500">
                            <svg
                              className="w-3.5 h-3.5 md:w-4 md:h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            <time dateTime={blog.created_at}>
                              {new Date(blog.created_at).toLocaleDateString(
                                "en-US",
                                {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                }
                              )}
                            </time>
                          </div>
                        </div>

                        {/* Title */}
                        <h2 className="text-xl md:text-2xl font-bold text-slate-900 line-clamp-2 group-hover:text-purple-700 transition-colors duration-200">
                          {blog.title}
                        </h2>

                        {/* Content Preview */}
                        <p className="mt-3 text-sm md:text-base text-slate-600 line-clamp-3">
                          {blog.content.replace(/<[^>]*>/g, "").substring(0, 150)}
                        </p>
                      </div>

                      {/* Read More */}
                      <div className="mt-5 pt-5 border-t border-gray-100">
                        <div className="flex items-center font-semibold text-purple-700 group-hover:text-purple-800 transition-colors duration-200">
                          <span className="text-sm md:text-base">
                            Read Article
                          </span>
                          <svg
                            className="ml-2 h-4 w-4 md:h-5 md:w-5 transition-transform duration-300 group-hover:translate-x-1.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2.5}
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 12h14M13 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}