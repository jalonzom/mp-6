import { GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, GITHUB_REDIRECT_URI } from "./githubConfig";

export default async function getGitHubAccessToken(code: string): Promise<string | null> {
    const res = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify({
            client_id: GITHUB_CLIENT_ID,
            client_secret: GITHUB_CLIENT_SECRET,
            code: code,
            redirect_uri: GITHUB_REDIRECT_URI,
        }),
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error(`GitHub token request failed with ${res.status}`);
    }

    const data = await res.json();
    return data.access_token ? data.access_token : null;
}
