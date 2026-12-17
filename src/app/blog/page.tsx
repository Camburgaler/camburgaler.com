import type { Metadata } from "next";
import Link from "next/link";

import { getPosts } from "../lib/server/blog";

export const revalidate = 3600;

export const metadata: Metadata = {
    title: "Blog — Cameron Chrobocinski",
    description: "Posts about my projects and things I learn.",
};

export default async function BlogIndex() {
    const posts = await getPosts();

    return (
        <div className="container">
            <header className="row center">
                <h1>
                    <Link href="/">Cameron Chrobocinski</Link>
                </h1>
                <Link href="/blog">Blog</Link>
            </header>
            <main className="row center">
                <section
                    className="column"
                    style={{ maxWidth: "700px", gap: "15px", width: "100%" }}
                >
                    <h2>Blog</h2>
                    {posts.length === 0 && <p>No posts yet.</p>}
                    {posts.map((post) => (
                        <article key={post.slug}>
                            <h3>
                                <Link href={`/blog/${post.slug}`}>
                                    {post.title}
                                </Link>
                            </h3>
                            <p style={{ margin: 0 }}>{post.date}</p>
                            <p>{post.description}</p>
                        </article>
                    ))}
                </section>
            </main>
        </div>
    );
}
