import buttonStyling from "./buttonStyling";
import cardStyling from "./cardStyling";

export default function SignInCard(props: { message?: string }) {
    return (
        <section className={cardStyling}>
            <h2 className="mb-2 text-3xl font-bold text-brand-rose">Got GitHub?</h2>
            <p className="mb-6">Sign in with your GitHub account to see your profile information.</p>
            {props.message && (
                <p role="alert" className="mb-6 border-3 border-red-800 bg-brand-cream p-2.5 text-red-800">
                    {props.message}
                </p>
            )}
            <a href="/api/auth/login" className={`inline-block ${buttonStyling}`}>Sign in with GitHub</a>
        </section>
    );
}
