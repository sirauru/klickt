import AuthForm from "@/components/auth/AuthForm";

export const metadata = {
    title: "Sign up · Klickt",
};

function SignupPage() {
    return <AuthForm mode="signup" />;
}

export default SignupPage;