import type { Metadata } from "next";
import Link from "next/link";

import Navbar from "../lib/components/Navbar";
import { getPosts } from "../lib/server/blog";

export const revalidate = 3600;

export const metadata: Metadata = {
    title: "Cameron Chrobocinski's Blog",
    description: "Posts about my projects and things I learn.",
};

const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Blog" },
];

export default async function BlogIndex() {
    const posts = await getPosts();

    return (
        <div className="container">
            <header className="row center">
                <h1>Cameron Chrobocinski&apos;s Blog</h1>
            </header>
            <Navbar links={NAV_LINKS} />
            <main className="row center">
                <section
                    className="column"
                    style={{ maxWidth: "700px", gap: "15px", width: "100%" }}
                >
                    {posts.length === 0 && <p>No posts yet.</p>}
                    {posts.map((post) => (
                        <article key={post.slug}>
                            <h3
                                style={{
                                    textAlign: "left",
                                    padding: 0,
                                    margin: 0,
                                }}
                            >
                                <Link href={`/blog/${post.slug}`}>
                                    [{post.date}] {post.title}
                                </Link>
                            </h3>
                            <p style={{ margin: 0 }}>{post.description}</p>
                        </article>
                    ))}
                </section>
            </main>
        </div>
    );
}
