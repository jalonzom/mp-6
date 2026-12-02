export default async function fetchGitHub(path: string, accessToken: string) {
    const res = await fetch(`https://api.github.com${path}`, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/vnd.github+json",
        },
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error(`GitHub request to ${path} failed with ${res.status}`);
    }
    return res.json();
}
