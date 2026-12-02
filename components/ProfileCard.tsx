import Image from "next/image";
import Link from "next/link";
import type { GitHubUser } from "@/types/GitHubUser";
import buttonStyling from "./buttonStyling";
import cardStyling from "./cardStyling";

export default function ProfileCard(props: { user: GitHubUser }) {
    const { user } = props;
    const labelStyling = "font-bold text-brand-rose";

    return (
        <section className={cardStyling}>
            <h2 className="mb-4 text-3xl font-bold text-brand-rose">You are signed in!</h2>
            <Image
                src={user.avatarUrl}
                alt={`${user.username}'s profile picture`}
                width={120}
                height={120}
                loading="eager"
                className="mx-auto mb-4 border-4 border-brand-rose"
            />
            <div className="mb-6 border-3 border-brand-blue bg-brand-light p-4 text-left">
                <p className="mb-2"><span className={labelStyling}>Name:</span> {user.name}</p>
                <p className="mb-2"><span className={labelStyling}>Username:</span> {user.username}</p>
                <p className="break-all"><span className={labelStyling}>Email:</span> {user.email || "Not available"}</p>
            </div>
            <Link href="/" className={`inline-block ${buttonStyling}`}>Sign out</Link>
        </section>
    );
}
