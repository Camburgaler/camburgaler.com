import languageColors from "../../language-colors.json";

import ContactForm from "./lib/components/ContactForm";
import { ALLOWED_API_REPOS } from "./lib/constants";
import { getRepoLanguages, getRepoMetadata } from "./lib/server/githubApi";

import { renderRepoElements } from "./script";

export const revalidate = 3600;

export default async function Home() {
    const age = Math.floor(
        new Date().getTime() / 1000 / 60 / 60 / 24 / 365 -
            new Date(1999, 0, 9, 0, 0, 0, 0).getTime() /
                1000 /
                60 /
                60 /
                24 /
                365,
    );

    const repos = await Promise.all(
        ALLOWED_API_REPOS.map(async (repo) => {
            const [meta, langs] = await Promise.all([
                getRepoMetadata(repo),
                getRepoLanguages(repo),
            ]);
            return {
                repo,
                meta: meta.ok ? meta.data : undefined,
                langs: langs.ok ? langs.data : undefined,
            };
        }),
    );
    repos.sort(
        (a, b) =>
            new Date(b.meta?.updated_at ?? 0).getTime() -
            new Date(a.meta?.updated_at ?? 0).getTime(),
    );

    return (
        <div className="container">
            <header className="row center">
                <h1>Cameron Chrobocinski</h1>
            </header>
            <main className="row center" style={{ flexWrap: "wrap-reverse" }}>
                <section
                    className="column"
                    style={{ maxWidth: "700px", gap: "15px", width: "100%" }}
                >
                    <h2>About Me</h2>
                    <p>
                        Hello! My name is Cameron Chrobocinski and I am a junior
                        software engineer at USAA. I grew up in Corpus Christi,
                        Texas and graduated from Texas A&M University - Corpus
                        Christi with a Bachelor of Science in Computer Science.
                        I currently live in Bryan, Texas. I am {age + " "}years
                        old. My wife, Mary; my daughters, Amelia and Briar; and
                        my son, Dean are my inspiration. My corgi, Gidget, has
                        kept me company since 2019. In my scant free time, I
                        work on personal coding projects, play video games, and
                        play Tabletop Roleplaying Games (e.g. Dungeons &
                        Dragons). I learn best through examples and hands-on
                        experience. If you&apos;d like to chat, please email me.
                    </p>
                    <span
                        style={{
                            justifyContent: "center",
                            display: "flex",
                        }}
                    >
                        <a href="mailto:cameronchrobo@gmail.com">
                            cameronchrobo@gmail.com
                        </a>
                    </span>
                    <h2>Projects</h2>
                    {repos.map((r) =>
                        renderRepoElements(
                            r.repo,
                            r.meta,
                            r.langs,
                            languageColors,
                        ),
                    )}
                    <h2>Elsewhere</h2>
                    <ul
                        style={{
                            display: "flex",
                            gap: "15px",
                            listStyle: "none",
                            padding: 0,
                        }}
                    >
                        <li>
                            <a href="https://github.com/Camburgaler">GitHub</a>
                        </li>
                        <li>
                            <a href="https://www.linkedin.com/in/cameron-chrobocinski">
                                LinkedIn
                            </a>
                        </li>
                    </ul>
                    <ContactForm />
                </section>
            </main>
        </div>
    );
}
