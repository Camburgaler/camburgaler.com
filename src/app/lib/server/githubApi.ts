import {
    GITHUB_METADATA_HOST,
    GITHUB_METADATA_REPOS_PATH,
    GITHUB_USERNAME,
} from "@camburgaler/latin-hypercube-shared";

import { GithubMetadata } from "../types/githubMetadata";

const GITHUB_METADATA_LANGUAGES_PATH = "/languages";
const GITHUB_CACHE_SECONDS = 3600;

export type GithubFetchResult<T> =
    | { ok: true; data: T }
    | { ok: false; status: number };

async function fetchGithub<T>(path: string): Promise<GithubFetchResult<T>> {
    const url = `${GITHUB_METADATA_HOST}${GITHUB_METADATA_REPOS_PATH}/${GITHUB_USERNAME}/${path}`;

    const res = await fetch(url, {
        headers: process.env.GITHUB_PAT
            ? {
                  Authorization: `Bearer ${process.env.GITHUB_PAT}`,
              }
            : {},
        next: { revalidate: GITHUB_CACHE_SECONDS },
    });

    if (!res.ok) {
        return { ok: false, status: res.status };
    }
    return { ok: true, data: (await res.json()) as T };
}

export function getRepoMetadata(
    repo: string,
): Promise<GithubFetchResult<GithubMetadata>> {
    return fetchGithub<GithubMetadata>(repo);
}

export function getRepoLanguages(
    repo: string,
): Promise<GithubFetchResult<Record<string, number>>> {
    return fetchGithub<Record<string, number>>(
        `${repo}${GITHUB_METADATA_LANGUAGES_PATH}`,
    );
}
