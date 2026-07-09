import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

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

async function getCourses(): Promise<Course[]> {
    try {
        const res = await fetch(`${API_URL}/api/courses`, {
            cache: "no-store",
        });

        if (!res.ok) {
            console.error("Failed to fetch courses");
            return [];
        }

        const data: Course[] = await res.json();
        return data.filter((course) => course.status === "Published");
    } catch (error) {
        console.error("Error fetching courses:", error);
        return [];
    }
}

export const metadata: Metadata = {
    title: "Courses | Riya Law Academy",
    description: "Explore our law preparation courses designed for Judiciary, CLAT, AIBE and other competitive examinations.",
};

export default async function CoursesPage() {
    const courses = await getCourses();

    return (
        <>
            <section className="bg-gradient-to-b from-white to-purple-50 py-24">
                <div className="mx-auto max-w-7xl px-6">
                    {/* Header */}
                    <div className="mb-16 text-center">
                        <span className="inline-flex rounded-full bg-purple-100 px-5 py-2 text-sm font-semibold text-purple-700">
                            Our Courses
                        </span>
                        <h1 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
                            Explore Our Courses
                        </h1>
                        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
                            Choose the course that best fits your legal career goals and
                            start learning from experienced mentors.
                        </p>
                    </div>

                    {courses.length === 0 ? (
                        <div className="py-20 text-center text-lg text-gray-500">
                            No courses available.
                        </div>
                    ) : (
                        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
                            {courses.map((course) => (
                                <Link
                                    key={course.id}
                                    href={`/courses/${course.slug}`}  // ← slug ব্যবহার করা হচ্ছে
                                    className="group overflow-hidden rounded-[30px] bg-white shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
                                >
                                    {/* Image */}
                                    <div className="relative h-72 w-full overflow-hidden">
                                        <Image
                                            src={course.image || "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800"}
                                            alt={course.title}
                                            fill
                                            sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                                            className="object-cover transition duration-700 group-hover:scale-110"
                                        />
                                        {course.badge && (
                                            <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-purple-700 shadow">
                                                {course.badge}
                                            </span>
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="p-7">
                                        <h2 className="text-2xl font-bold text-slate-900 transition group-hover:text-purple-700">
                                            {course.title}
                                        </h2>
                                        <p className="mt-4 line-clamp-3 text-slate-600">
                                            {course.description || "No description available."}
                                        </p>
                                        <div className="mt-6 flex items-center font-semibold text-purple-700">
                                            Explore Course
                                            <svg className="ml-2 h-5 w-5 transition group-hover:translate-x-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* JSON-LD */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "CollectionPage",
                        name: "Courses",
                        description: "Law preparation courses offered by Riya Law Academy.",
                        itemListElement: courses.map((course, index) => ({
                            "@type": "ListItem",
                            position: index + 1,
                            item: {
                                "@type": "Course",
                                name: course.title,
                                description: course.description || "",
                                url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/courses/${course.slug}`,
                            },
                        })),
                    }),
                }}
            />
        </>
    );
}