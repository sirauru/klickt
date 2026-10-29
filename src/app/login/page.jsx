import AuthForm from "@/components/auth/AuthForm";

export const metadata = {
    title: "Log in · Klickt",
};

function LoginPage() {
    return <AuthForm mode="login" />;
}

export default LoginPage;