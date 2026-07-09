import { MetadataRoute } from "next";

const BASE_URL = "https://riyalawacademy.com";

// Types
type Blog = {
    id: number;
    slug: string;
    title: string;
    status: string;
    updated_at: string;
    created_at: string;
};

type Course = {
    id: number;
    slug: string;
    title: string;
    status: string;
    updated_at: string;
    created_at: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    try {
        // Fetch blogs
        const blogsRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blogs?all=true`, {
            cache: "no-store",
        });
        
        // Fetch courses
        const coursesRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/courses?all=true`, {
            cache: "no-store",
        });

        const blogs: Blog[] = blogsRes.ok ? await blogsRes.json() : [];
        const courses: Course[] = coursesRes.ok ? await coursesRes.json() : [];

        // Blog URLs
        const blogUrls: MetadataRoute.Sitemap = blogs
            .filter((blog: Blog) => blog.status === "Published")
            .map((blog: Blog) => ({
                url: `${BASE_URL}/blog/${blog.slug}`,
                lastModified: new Date(blog.updated_at || blog.created_at),
                changeFrequency: "weekly" as const,
                priority: 0.8,
            }));

        // Course URLs
        const courseUrls: MetadataRoute.Sitemap = courses
            .filter((course: Course) => course.status === "Published")
            .map((course: Course) => ({
                url: `${BASE_URL}/courses/${course.slug}`,
                lastModified: new Date(course.updated_at || course.created_at),
                changeFrequency: "weekly" as const,
                priority: 0.8,
            }));

        // All pages
        const pages: MetadataRoute.Sitemap = [
            {
                url: BASE_URL,
                lastModified: new Date(),
                changeFrequency: "daily" as const,
                priority: 1.0,
            },
            {
                url: `${BASE_URL}/about`,
                lastModified: new Date(),
                changeFrequency: "monthly" as const,
                priority: 0.7,
            },
            {
                url: `${BASE_URL}/courses`,
                lastModified: new Date(),
                changeFrequency: "daily" as const,
                priority: 0.9,
            },
            {
                url: `${BASE_URL}/blog`,
                lastModified: new Date(),
                changeFrequency: "daily" as const,
                priority: 0.9,
            },
            {
                url: `${BASE_URL}/mocktest`,
                lastModified: new Date(),
                changeFrequency: "weekly" as const,
                priority: 0.7,
            },
            {
                url: `${BASE_URL}/admission`,
                lastModified: new Date(),
                changeFrequency: "monthly" as const,
                priority: 0.6,
            },
            {
                url: `${BASE_URL}/success-stories`,
                lastModified: new Date(),
                changeFrequency: "monthly" as const,
                priority: 0.6,
            },
            {
                url: `${BASE_URL}/contact`,
                lastModified: new Date(),
                changeFrequency: "monthly" as const,
                priority: 0.5,
            },
        ];

        return [...pages, ...blogUrls, ...courseUrls];
    } catch (error) {
        console.error("Sitemap generation error:", error);
        
        // Return base URLs if API fails
        return [
            {
                url: BASE_URL,
                lastModified: new Date(),
                changeFrequency: "daily" as const,
                priority: 1.0,
            },
            {
                url: `${BASE_URL}/about`,
                lastModified: new Date(),
                changeFrequency: "monthly" as const,
                priority: 0.7,
            },
            {
                url: `${BASE_URL}/courses`,
                lastModified: new Date(),
                changeFrequency: "daily" as const,
                priority: 0.9,
            },
            {
                url: `${BASE_URL}/blog`,
                lastModified: new Date(),
                changeFrequency: "daily" as const,
                priority: 0.9,
            },
            {
                url: `${BASE_URL}/mocktest`,
                lastModified: new Date(),
                changeFrequency: "weekly" as const,
                priority: 0.7,
            },
            {
                url: `${BASE_URL}/admission`,
                lastModified: new Date(),
                changeFrequency: "monthly" as const,
                priority: 0.6,
            },
            {
                url: `${BASE_URL}/success-stories`,
                lastModified: new Date(),
                changeFrequency: "monthly" as const,
                priority: 0.6,
            },
            {
                url: `${BASE_URL}/contact`,
                lastModified: new Date(),
                changeFrequency: "monthly" as const,
                priority: 0.5,
            },
        ];
    }
}