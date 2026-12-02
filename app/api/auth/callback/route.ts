import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
    const url = new URL(req.url);
    const code = url.searchParams.get("code");
    const returnedState = url.searchParams.get("state");

    const cookieStore = await cookies();
    const storedState = cookieStore.get("oauth_state")?.value;

    if (!code || !returnedState || returnedState !== storedState) {
        redirect("/?error=signin");
    }

    redirect(`/profile?code=${code}`);
}
