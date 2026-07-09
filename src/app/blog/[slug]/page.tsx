import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";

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

async function getBlog(slug: string): Promise<Blog | null> {
  try {
    const res = await fetch(`${API_URL}/api/blogs/slug/${slug}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(`Blog not found: ${slug}`, res.status);
      return null;
    }

    const blog: Blog = await res.json();
    return blog;
  } catch (error) {
    console.error("Error fetching blog:", error);
    return null;
  }
}

// ✅ Next.js 15 - params is a Promise
type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    return {
      title: "Blog Not Found | Riya Law Academy",
      description: "The blog post you are looking for does not exist.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const plainText = blog.content.replace(/<[^>]*>/g, "").substring(0, 160);
  const canonicalUrl = `https://riyalawacademy.com/blog/${blog.slug}`;

  return {
    title: `${blog.title} | Riya Law Academy - Legal Knowledge Hub`,
    description: plainText,
    keywords: `${blog.category}, law, legal knowledge, judiciary preparation, exam tips, career guide, ${blog.title}`,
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
      title: `${blog.title} | Riya Law Academy`,
      description: plainText,
      images: blog.image
        ? [
            {
              url: blog.image,
              width: 1200,
              height: 630,
              alt: blog.title,
            },
          ]
        : [],
      type: "article",
      publishedTime: blog.created_at,
      modifiedTime: blog.updated_at || blog.created_at,
      url: canonicalUrl,
      siteName: "Riya Law Academy",
      section: blog.category,
      tags: [blog.category, "law", "judiciary", "legal education"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${blog.title} | Riya Law Academy`,
      description: plainText,
      images: blog.image ? [blog.image] : [],
      site: "@riyalawacademy",
      creator: "@riyalawacademy",
    },
    alternates: {
      canonical: canonicalUrl,
    },
    category: blog.category,
    classification: "Law, Judiciary, Legal Education",
  };
}

// ✅ Generate Complete JSON-LD with all SEO fields
const generateBlogJsonLd = (blog: Blog) => {
  const plainText = blog.content.replace(/<[^>]*>/g, "").substring(0, 200);
  const canonicalUrl = `https://riyalawacademy.com/blog/${blog.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    image: blog.image || "",
    datePublished: blog.created_at,
    dateModified: blog.updated_at || blog.created_at,
    author: {
      "@type": "Person",
      name: "Riya Law Academy Team",
      url: "https://riyalawacademy.com/about",
    },
    publisher: {
      "@type": "Organization",
      name: "Riya Law Academy",
      logo: {
        "@type": "ImageObject",
        url: "https://riyalawacademy.com/logo.png",
      },
    },
    description: plainText,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    keywords: `${blog.category}, law, judiciary, legal education, exam preparation, career guidance`,
    about: {
      "@type": "Thing",
      name: blog.category,
    },
    articleSection: blog.category,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    copyrightHolder: {
      "@type": "Organization",
      name: "Riya Law Academy",
    },
    copyrightYear: new Date(blog.created_at).getFullYear(),
  };
};

// ✅ Generate Breadcrumb JSON-LD
const generateBreadcrumbJsonLd = (blog: Blog) => ({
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
    {
      "@type": "ListItem",
      position: 3,
      name: blog.title,
      item: `https://riyalawacademy.com/blog/${blog.slug}`,
    },
  ],
});

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    notFound();
  }

  const jsonLd = generateBlogJsonLd(blog);
  const breadcrumbJsonLd = generateBreadcrumbJsonLd(blog);

  return (
    <>
      {/* ✅ JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-purple-100 py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {/* ✅ Breadcrumb Navigation (User-facing) */}
          <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-purple-600 transition-colors">
              Home
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/blog" className="hover:text-purple-600 transition-colors">
              Blog
            </Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-purple-700 font-medium truncate max-w-[200px]">
              {blog.title}
            </span>
          </nav>

          {/* Back Button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 transition-colors mb-8"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Blogs
          </Link>

          {/* Blog Content */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {blog.image && (
              <div className="relative h-96 w-full">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  title={blog.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 1200px"
                />
              </div>
            )}

            <div className="p-6 md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <span className="inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
                  {blog.category
                    .replace("-", " ")
                    .replace(/\b\w/g, (l) => l.toUpperCase())}
                </span>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <time dateTime={blog.created_at}>
                    📅 {new Date(blog.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  {blog.updated_at && blog.updated_at !== blog.created_at && (
                    <span className="text-xs text-gray-400">
                      Updated: {new Date(blog.updated_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  )}
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                {blog.title}
              </h1>

              <div className="prose prose-lg max-w-none prose-headings:text-purple-700 prose-a:text-purple-600 prose-strong:text-purple-800">
                {blog.content.split("\n").map((paragraph: string, index: number) => (
                  <p key={index} className="mb-4 text-slate-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Share Section */}
          <div className="mt-8 flex flex-wrap items-center gap-4 justify-center">
            <span className="text-sm text-gray-600">Share this article:</span>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                blog.title
              )}&url=${encodeURIComponent(
                `https://riyalawacademy.com/blog/${blog.slug}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors"
              aria-label="Share on Twitter"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Twitter
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                `https://riyalawacademy.com/blog/${blog.slug}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              aria-label="Share on LinkedIn"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                `https://riyalawacademy.com/blog/${blog.slug}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
              aria-label="Share on Facebook"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </a>
          </div>
        </div>
      </article>
    </>
  );
}