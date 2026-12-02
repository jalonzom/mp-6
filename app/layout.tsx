import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
    title: "CS303 OAuth App",
    description: "Sign in with GitHub to see your account information",
};

export default function RootLayout(
    { children }: Readonly<{ children: React.ReactNode }>
) {
    return (
        <html lang="en">
            <body>
                <Header />
                <main>{children}</main>
            </body>
        </html>
    );
}
