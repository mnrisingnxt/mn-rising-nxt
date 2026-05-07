import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://mnrisingnxt.com";
  const routes = [
    "",
    "/why",
    "/students",
    "/parents",
    "/schools",
    "/sponsors",
    "/professionals",
    "/events",
    "/about",
    "/signup",
    "/contact",
    "/privacy",
  ];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
