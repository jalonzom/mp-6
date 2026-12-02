import { redirect } from "next/navigation";
import ProfileCard from "@/components/ProfileCard";
import SignInCard from "@/components/SignInCard";
import getGitHubAccessToken from "@/lib/getGitHubAccessToken";
import getGitHubUser from "@/lib/getGitHubUser";

export const dynamic = "force-dynamic";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
    const { code } = await searchParams;
    if (!code) {
        redirect("/");
    }

    const accessToken = await getGitHubAccessToken(code);
    if (!accessToken) {
        return <SignInCard message="Your sign-in has ended. Please sign in again." />;
    }

    const user = await getGitHubUser(accessToken);
    return <ProfileCard user={user} />;
}
