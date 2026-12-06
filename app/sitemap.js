const routes = ["", "/about", "/products", "/gallery", "/blog", "/contact"];
export default function sitemap() {
  return routes.map((path) => ({
    url: `https://ptmasinvestgroup.com${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8
  }));
}
