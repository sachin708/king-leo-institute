const siteUrl = "https://kingleotattoozinstitute.com";

const routes = ["/", "/contact", "/content", "/programs", "/privacy", "/terms"];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.6,
  }));
}
