
const SITE_URL = "https://ptmasinvestgroup.com";

const routes = [
  { path: "", priority: 1.0, frequency: "weekly" },
  { path: "/about", priority: 0.8, frequency: "monthly" },
  { path: "/products", priority: 0.9, frequency: "weekly" },
  { path: "/gallery", priority: 0.7, frequency: "monthly" },
  { path: "/blog", priority: 0.8, frequency: "weekly" },
  { path: "/contact", priority: 0.8, frequency: "monthly" },
];

export default function sitemap() {
  const lastModified = new Date();

  return routes.map(({ path, priority, frequency }) => ({
    url: `${SITE_URL}${path || ""}/`,
    lastModified,
    changeFrequency: frequency,
    priority,
  }));
}
