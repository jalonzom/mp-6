import type { GitHubUser } from "@/types/GitHubUser";
import fetchGitHub from "./fetchGitHub";

interface GitHubEmail {
    email: string;
    primary: boolean;
    verified: boolean;
}

async function getPrimaryEmail(accessToken: string): Promise<string | null> {
    const emails: GitHubEmail[] = await fetchGitHub("/user/emails", accessToken);
    const primary = emails.find((e) => e.primary && e.verified);
    return primary ? primary.email : null;
}

export default async function getGitHubUser(accessToken: string): Promise<GitHubUser> {
    const data = await fetchGitHub("/user", accessToken);

    return {
        username: data.login,
        name: data.name ? data.name : data.login,
        email: data.email ? data.email : await getPrimaryEmail(accessToken),
        avatarUrl: data.avatar_url,
    };
}
