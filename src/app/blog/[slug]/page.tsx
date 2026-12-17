import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import MarkdownRenderer from "../../lib/components/MarkdownRenderer";
import { getPost, getPostSlugs } from "../../lib/server/blog";

export const revalidate = 3600;

export async function generateStaticParams() {
    const slugs = await getPostSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) return {};
    return {
        title: `${post.meta.title} — Cameron Chrobocinski`,
        description: post.meta.description,
    };
}

export default async function BlogPost({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) notFound();

    return (
        <div className="container">
            <header className="row center">
                <h1>{post.meta.title}</h1>
                <Link href="/blog">Blog</Link>
            </header>
            <main className="row center">
                <section
                    className="column"
                    style={{ maxWidth: "700px", gap: "15px", width: "100%" }}
                >
                    <p style={{ margin: 0 }}>{post.meta.date}</p>
                    <MarkdownRenderer content={post.content} />
                    <h2>
                        <Link href="/blog">All posts</Link>
                    </h2>
                </section>
            </main>
        </div>
    );
}
