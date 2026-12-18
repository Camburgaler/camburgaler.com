import { promises as fs } from "fs";
import path from "path";

import yaml from "js-yaml";

export type PostMeta = {
    slug: string;
    title: string;
    date: string;
    description: string;
    tags?: string[];
    draft?: boolean;
};

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "blog");

export async function getPostSlugs(): Promise<string[]> {
    const files = await fs.readdir(CONTENT_DIR);
    return files
        .filter((f) => f.endsWith(".md"))
        .map((f) => f.replace(/\.md$/, ""));
}

export async function getPost(
    slug: string,
): Promise<{ meta: PostMeta; content: string } | null> {
    try {
        const raw = await fs.readFile(
            path.join(CONTENT_DIR, `${slug}.md`),
            "utf-8",
        );
        const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
        if (!match) return null;
        const meta = yaml.load(match[1]) as Omit<PostMeta, "slug">;
        // Drafts are invisible: no index/RSS entry, no prerendered page (404)
        if (meta.draft) return null;
        return { meta: { ...meta, slug }, content: match[2] };
    } catch {
        return null;
    }
}

export async function getPosts(): Promise<PostMeta[]> {
    const slugs = await getPostSlugs();
    const posts = await Promise.all(
        slugs.map(async (slug) => (await getPost(slug))?.meta),
    );
    return posts
        .filter((p): p is PostMeta => p != null)
        .sort((a, b) => b.date.localeCompare(a.date));
}
