import type { MetadataRoute } from "next";

import { getPosts } from "./lib/server/blog";

export const revalidate = 3600;

const SITE_URL = "https://camburgaler.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts = await getPosts();
    return [
        { url: SITE_URL, lastModified: new Date() },
        { url: `${SITE_URL}/lhc`, lastModified: new Date() },
        { url: `${SITE_URL}/blog`, lastModified: new Date() },
        ...posts.map((post) => ({
            url: `${SITE_URL}/blog/${post.slug}`,
            lastModified: new Date(post.date),
        })),
    ];
}
