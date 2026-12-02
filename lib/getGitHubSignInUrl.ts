import { GITHUB_CLIENT_ID, GITHUB_REDIRECT_URI } from "./githubConfig";

const SCOPE = "read:user user:email";

export default function getGitHubSignInUrl(state: string): string {
    const authUrl = new URL("https://github.com/login/oauth/authorize");
    authUrl.searchParams.set("client_id", GITHUB_CLIENT_ID);
    authUrl.searchParams.set("redirect_uri", GITHUB_REDIRECT_URI);
    authUrl.searchParams.set("response_type", "code");
    authUrl.searchParams.set("scope", SCOPE);
    authUrl.searchParams.set("state", state);
    return authUrl.toString();
}
