import { ALLOWED_API_REPOS } from "@/app/lib/constants";
import { GithubMetadata } from "@/app/lib/types/githubMetadata";

import {
    GITHUB_METADATA_HOST,
    GITHUB_METADATA_REPOS_PATH,
    GITHUB_USERNAME,
} from "@camburgaler/latin-hypercube-shared";

import { NextRequest, NextResponse } from "next/server";

const GITHUB_CACHE_SECONDS = 3600;

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ repo: string }> },
): Promise<NextResponse<GithubMetadata | { error: string }>> {
    const { repo } = await params;

    if (!ALLOWED_API_REPOS.includes(repo)) {
        return NextResponse.json(
            { error: "Unknown repository" },
            { status: 404 },
        );
    }

    const githubMetadataUrl = `${GITHUB_METADATA_HOST}${GITHUB_METADATA_REPOS_PATH}/${GITHUB_USERNAME}/${repo}`;

    const githubMetadataRes = await fetch(githubMetadataUrl, {
        headers: process.env.GITHUB_PAT
            ? {
                  Authorization: `Bearer ${process.env.GITHUB_PAT}`,
              }
            : {},
        next: { revalidate: GITHUB_CACHE_SECONDS },
    });

    if (!githubMetadataRes.ok) {
        return NextResponse.json(
            {
                error: `GitHub API responded with status ${githubMetadataRes.status}`,
            },
            { status: githubMetadataRes.status },
        );
    }

    const data: GithubMetadata = {
        ...(await githubMetadataRes.json()),
    };
    return NextResponse.json(data);
}
