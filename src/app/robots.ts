import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/dashboard/",
          "/api/",
          "/_next/",
          "/static/",
          "/login/",
          "/signup/",
        ],
      },
    ],

    sitemap: "https://riyalawacademy.com/sitemap.xml",
  };
}