import AuthForm from "@/components/auth/AuthForm";

export const metadata = {
    title: "Log in · Klickt",
    robots: { index: false },
};

function LoginPage() {
    return <AuthForm mode="login" />;
}

export default LoginPage;