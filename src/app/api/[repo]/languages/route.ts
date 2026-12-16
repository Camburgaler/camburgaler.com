import { ALLOWED_API_REPOS } from "@/app/lib/constants";
import { getRepoLanguages } from "@/app/lib/server/githubApi";

import { NextRequest, NextResponse } from "next/server";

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

    const result = await getRepoLanguages(repo);
    if (!result.ok) {
        return NextResponse.json(
            { error: `GitHub API responded with status ${result.status}` },
            { status: result.status },
        );
    }
    return NextResponse.json(result.data);
}
