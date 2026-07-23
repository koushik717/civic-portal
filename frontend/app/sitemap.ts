import { MetadataRoute } from "next";
import { queryWP }                   from "@/lib/apollo-client";
import { GET_ALL_SLUGS_FOR_SITEMAP } from "@/lib/graphql/queries";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://civic-portal.vercel.app";

interface SitemapData {
  posts?:        { nodes: { slug: string; date: string }[] };
  departments?:  { nodes: { slug: string }[] };
  cityServices?: { nodes: { slug: string }[] };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL,                   lastModified: new Date(), changeFrequency: "daily",   priority: 1.0 },
    { url: `${SITE_URL}/departments`,  lastModified: new Date(), changeFrequency: "weekly",  priority: 0.9 },
    { url: `${SITE_URL}/services`,     lastModified: new Date(), changeFrequency: "weekly",  priority: 0.9 },
    { url: `${SITE_URL}/news`,         lastModified: new Date(), changeFrequency: "daily",   priority: 0.8 },
    { url: `${SITE_URL}/contact`,      lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  try {
    const data = await queryWP<SitemapData>(GET_ALL_SLUGS_FOR_SITEMAP);

    const postPages: MetadataRoute.Sitemap = (data?.posts?.nodes ?? []).map((p) => ({
      url:             `${SITE_URL}/news/${p.slug}`,
      lastModified:    new Date(p.date),
      changeFrequency: "monthly" as const,
      priority:        0.6,
    }));

    const deptPages: MetadataRoute.Sitemap = (data?.departments?.nodes ?? []).map((d) => ({
      url:             `${SITE_URL}/departments/${d.slug}`,
      lastModified:    new Date(),
      changeFrequency: "monthly" as const,
      priority:        0.7,
    }));

    return [...staticPages, ...deptPages, ...postPages];
  } catch {
    return staticPages;
  }
}
