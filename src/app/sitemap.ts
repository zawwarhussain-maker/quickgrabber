import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.quickgrabberllc.com";

  const routes = [
    "",
    "/services",
    "/services/custom-software-development",
    "/services/web-application-development",
    "/services/api-integration",
    "/services/ui-ux-design",
    "/about",
    "/process",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.9 : 0.8,
  }));
}
