import { ALLOWED_API_REPOS } from "@/app/lib/constants";
import { getRepoMetadata } from "@/app/lib/server/githubApi";
import { GithubMetadata } from "@/app/lib/types/githubMetadata";

import { NextRequest, NextResponse } from "next/server";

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

    const result = await getRepoMetadata(repo);
    if (!result.ok) {
        return NextResponse.json(
            { error: `GitHub API responded with status ${result.status}` },
            { status: result.status },
        );
    }
    return NextResponse.json(result.data);
}
