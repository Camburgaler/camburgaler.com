import { REPO_NAME_LATIN_HYPERCUBE_GENERATOR } from "@camburgaler/latin-hypercube-shared";

// Repo Names
export const REPO_NAME_DARK_SOULS_CHAR_SHEET = "dark-souls-char-sheet";

export const REPO_NAME_SCOUNDREL = "scoundrel";

export const REPO_NAME_HALIGTREE = "haligtree";

export const REPO_NAME_UNKLAIM = "unklaim";

export const REPO_NAME_SCHOLAR_UI = "scholar";

export const REPO_NAME_SCHOLAR_UTILS = "scholar-utils";

// Repos that may be queried through the /api/[repo] routes
export const ALLOWED_API_REPOS: readonly string[] = [
    REPO_NAME_DARK_SOULS_CHAR_SHEET,
    REPO_NAME_SCOUNDREL,
    REPO_NAME_HALIGTREE,
    REPO_NAME_LATIN_HYPERCUBE_GENERATOR,
    REPO_NAME_UNKLAIM,
    REPO_NAME_SCHOLAR_UI,
    REPO_NAME_SCHOLAR_UTILS,
];

// LHC Constraints
export const SMALLEST_INCREMENT: number = 0.00000000001;

// Language Colors
export const DEFAULT_LANGUAGE_COLOR: string = "#fff";
