import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Course = {
    id: number;
    slug: string;
    title: string;
    badge?: string;
    description?: string;
    image?: string;
    status?: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getCourse(slug: string): Promise<Course | null> {
    try {
        const res = await fetch(`${API_URL}/api/courses/slug/${slug}`, {
            cache: "no-store",
        });

        if (!res.ok) {
            if (res.status === 404) return null;
            console.error("Failed to fetch course");
            return null;
        }

        const course: Course = await res.json();

        // Only show if published
        if (course.status !== "Published") return null;

        return course;
    } catch (error) {
        console.error("Error fetching course:", error);
        return null;
    }
}

// Dynamic metadata for SEO
export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const course = await getCourse(slug);

    if (!course) {
        return {
            title: "Course Not Found",
            description: "The requested course could not be found.",
        };
    }

    return {
        title: `${course.title} | Riya Law Academy`,
        description: course.description || `Learn ${course.title} at Riya Law Academy. Expert-led courses for judiciary, CLAT, AIBE and more.`,
        openGraph: {
            title: `${course.title} | Riya Law Academy`,
            description: course.description || `Learn ${course.title} at Riya Law Academy. Expert-led courses for judiciary, CLAT, AIBE and more.`,
            images: course.image ? [course.image] : [],
            type: "website",
            url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/courses/${course.slug}`,
        },
        twitter: {
            card: "summary_large_image",
            title: `${course.title} | Riya Law Academy`,
            description: course.description || `Learn ${course.title} at Riya Law Academy. Expert-led courses for judiciary, CLAT, AIBE and more.`,
            images: course.image ? [course.image] : [],
        },
        alternates: {
            canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/courses/${course.slug}`,
        },
    };
}

export default async function CourseDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const course = await getCourse(slug);

    if (!course) {
        notFound();
    }

    return (
        <>
            {/* JSON-LD Schema for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Course",
                        name: course.title,
                        description: course.description || "",
                        provider: {
                            "@type": "Organization",
                            name: "Riya Law Academy",
                            url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
                        },
                        ...(course.image && {
                            image: course.image,
                        }),
                        url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/courses/${course.slug}`,
                    }),
                }}
            />

            <main className="min-h-screen bg-gradient-to-b from-white via-purple-50 to-white py-12 md:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    {/* Breadcrumb */}
                    <nav className="mb-8 flex items-center gap-2 text-sm text-gray-600" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-purple-700 hover:underline">
                            Home
                        </Link>
                        <span aria-hidden="true">/</span>
                        <Link href="/courses" className="hover:text-purple-700 hover:underline">
                            Courses
                        </Link>
                        <span aria-hidden="true">/</span>
                        <span className="text-purple-700 font-medium">{course.title}</span>
                    </nav>

                    {/* Course Content */}
                    <article className="overflow-hidden rounded-3xl bg-white shadow-2xl">
                        {/* Hero Image */}
                        <div className="relative h-72 md:h-[400px] w-full">
                            <Image
                                src={course.image || "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200"}
                                alt={course.title}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 1200px"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-8 left-8 right-8">
                                {course.badge && (
                                    <span className="inline-block rounded-full bg-purple-600 px-4 py-1.5 text-sm font-semibold text-white shadow-lg">
                                        {course.badge}
                                    </span>
                                )}
                                <h1 className="mt-3 text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                                    {course.title}
                                </h1>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="p-6 md:p-10">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">
                                Course Overview
                            </h2>
                            <p className="text-lg leading-relaxed text-slate-700">
                                {course.description || "No detailed description available."}
                            </p>

                            {/* CTA Section */}
                            <div className="mt-10 flex flex-wrap gap-4">
                                <Link
                                    href="/courses"
                                    className="rounded-2xl border-2 border-purple-200 bg-white px-8 py-4 font-semibold text-purple-700 transition hover:bg-purple-50"
                                >
                                 Back to All Courses
                                </Link>
                            </div>
                        </div>
                    </article>

                   
                </div>
            </main>
        </>
    );
}