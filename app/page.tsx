import SignInCard from "@/components/SignInCard";

export default async function Home({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
    const { error } = await searchParams;

    if (error) {
        return <SignInCard message="Sign-in was cancelled or could not be verified. Please try again." />;
    }
    return <SignInCard />;
}
