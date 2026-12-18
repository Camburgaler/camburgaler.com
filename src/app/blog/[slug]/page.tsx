import type { Metadata } from "next";
import { notFound } from "next/navigation";

import MarkdownRenderer from "../../lib/components/MarkdownRenderer";
import Navbar from "../../lib/components/Navbar";
import { getPost, getPostSlugs } from "../../lib/server/blog";

export const revalidate = 3600;

const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Blog" },
];

export async function generateStaticParams() {
    const slugs = await getPostSlugs();
    const posts = await Promise.all(slugs.map((slug) => getPost(slug)));
    return posts
        .filter((p): p is NonNullable<typeof p> => p != null)
        .map((p) => ({ slug: p.meta.slug }));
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
            </header>
            <Navbar links={NAV_LINKS} />
            <main className="row center">
                <section
                    className="column"
                    style={{ maxWidth: "700px", gap: "15px", width: "100%" }}
                >
                    <p style={{ margin: 0 }}>{post.meta.date}</p>
                    <MarkdownRenderer content={post.content} />
                </section>
            </main>
        </div>
    );
}
