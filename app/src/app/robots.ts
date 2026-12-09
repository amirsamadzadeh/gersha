import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // private or useless pages for search
      disallow: [
        "/cart",
        "/login-register",
        "/dashboard",
        "/control-panel",
        "/payment",
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
