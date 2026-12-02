import { NextResponse } from "next/server";
import getGitHubSignInUrl from "@/lib/getGitHubSignInUrl";

export const dynamic = "force-dynamic";

export async function GET() {
    const state = crypto.randomUUID();
    const res = NextResponse.redirect(getGitHubSignInUrl(state));

    res.cookies.set("oauth_state", state, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 10 * 60,
    });

    return res;
}
