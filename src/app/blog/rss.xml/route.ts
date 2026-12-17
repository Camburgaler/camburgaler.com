import { NextResponse } from "next/server";

import { getPost, getPosts } from "../../lib/server/blog";

export const revalidate = 3600;

const SITE_URL = "https://camburgaler.com";

function escapeXml(s: string): string {
    return s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

export async function GET() {
    const posts = await getPosts();
    const items = await Promise.all(
        posts.map(async (p) => {
            const post = await getPost(p.slug);
            return [
                "    <item>",
                `      <title>${escapeXml(p.title)}</title>`,
                `      <link>${SITE_URL}/blog/${p.slug}</link>`,
                `      <guid>${SITE_URL}/blog/${p.slug}</guid>`,
                `      <pubDate>${new Date(p.date).toUTCString()}</pubDate>`,
                `      <description>${escapeXml(p.description)}</description>`,
                `      <content:encoded><![CDATA[${post?.content ?? ""}]]></content:encoded>`,
                "    </item>",
            ].join("\n");
        }),
    );

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Cameron Chrobocinski — Blog</title>
    <link>${SITE_URL}/blog</link>
    <description>Posts about my projects and things I learn.</description>
    <language>en-us</language>
${items.join("\n")}
  </channel>
</rss>
`;

    return new NextResponse(xml, {
        headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
    });
}
