"use client";

import buttonStyling from "@/components/buttonStyling";
import cardStyling from "@/components/cardStyling";

export default function Error({ retry }: { retry: () => void }) {
    return (
        <section className={cardStyling}>
            <h2 className="mb-2 text-3xl font-bold text-brand-rose">Something went wrong</h2>
            <p className="mb-6">We could not reach GitHub. Please try again in a moment.</p>
            <button className={buttonStyling} onClick={() => retry()}>Try again</button>
        </section>
    );
}
