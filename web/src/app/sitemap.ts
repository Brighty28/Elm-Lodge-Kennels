import type { MetadataRoute } from "next";
import { client } from "@/sanity/client";
import { SITE_URL } from "@/lib/site";

/* /sitemap.xml for search engines (the human-readable sitemap is /sitemap). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["", "/kennels", "/facilities", "/prices", "/faq", "/privacy-policy", "/about-us", "/contact-us", "/news"];

  const data = await client
    .fetch<{ pages: { slug: string; updated: string }[]; articles: { slug: string; updated: string }[] }>(
      `{
        "pages": *[_type == "page" && defined(slug.current) && isMembersOnly != true && !(slug.current in ["thank-you"])]{ "slug": slug.current, "updated": _updatedAt },
        "articles": *[_type == "article" && defined(slug.current)]{ "slug": slug.current, "updated": _updatedAt }
      }`,
    )
    .catch(() => ({ pages: [], articles: [] }));

  const seen = new Set(staticRoutes);
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  for (const page of data.pages) {
    const route = `/${page.slug}`;
    if (seen.has(route)) continue;
    seen.add(route);
    entries.push({ url: `${SITE_URL}${route}`, lastModified: page.updated, changeFrequency: "monthly", priority: 0.6 });
  }

  for (const article of data.articles) {
    entries.push({
      url: `${SITE_URL}/news/${article.slug}`,
      lastModified: article.updated,
      changeFrequency: "yearly",
      priority: 0.4,
    });
  }

  return entries;
}
