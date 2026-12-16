export default function robots() {
  return {
    rules: {
      userAgent: "*",
      disallow: ["/checkout/", "/orders/", "/kitchen/"],
    },
    sitemap: "https://example.com/sitemap.xml",
  };
}
