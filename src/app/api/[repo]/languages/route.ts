import { ALLOWED_API_REPOS } from "@/app/lib/constants";

import {
    GITHUB_METADATA_HOST,
    GITHUB_METADATA_REPOS_PATH,
    GITHUB_USERNAME,
} from "@camburgaler/latin-hypercube-shared";

import { NextRequest, NextResponse } from "next/server";

const GITHUB_METADATA_LANGUAGES_PATH = "/languages";
const GITHUB_CACHE_SECONDS = 3600;

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ repo: string }> },
) {
    const { repo } = await params;

    if (!ALLOWED_API_REPOS.includes(repo)) {
        return NextResponse.json(
            { error: "Unknown repository" },
            { status: 404 },
        );
    }

    const githubLanguagesUrl = `${GITHUB_METADATA_HOST}${GITHUB_METADATA_REPOS_PATH}/${GITHUB_USERNAME}/${repo}${GITHUB_METADATA_LANGUAGES_PATH}`;

    const githubLanguagesRes = await fetch(githubLanguagesUrl, {
        headers: process.env.GITHUB_PAT
            ? {
                  Authorization: `Bearer ${process.env.GITHUB_PAT}`,
              }
            : {},
        next: { revalidate: GITHUB_CACHE_SECONDS },
    });

    if (!githubLanguagesRes.ok) {
        return NextResponse.json(
            {
                error: `GitHub API responded with status ${githubLanguagesRes.status}`,
            },
            { status: githubLanguagesRes.status },
        );
    }

    const data: Record<string, number> = {
        ...(await githubLanguagesRes.json()),
    };
    return NextResponse.json(data);
}
