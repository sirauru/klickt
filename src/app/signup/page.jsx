import AuthForm from "@/components/auth/AuthForm";

export const metadata = {
    title: "Sign up · Klickt",
    robots: { index: false },
};

function SignupPage() {
    return <AuthForm mode="signup" />;
}

export default SignupPage;