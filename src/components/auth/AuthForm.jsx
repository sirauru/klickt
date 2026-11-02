"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FormField from "./FormField";
import PasswordChecklist from "./PasswordChecklist";
import GoogleButton from "./GoogleButton";
import { SITE_NAME } from "@/data/siteData";
import { createClient } from "@/lib/supabase/client";
import { getPasswordChecks, validateAuth } from "@/lib/validators";
import "./AuthForm.css";

const COPY = {
    login: {
        crumb: "Log in",
        title: "Welcome back",
        subtitle: "Log in to edit your page.",
        submit: "Log in",
        switchText: "No account yet?",
        switchLabel: "Sign up",
        switchHref: "/signup",
        passwordAutoComplete: "current-password",
    },
    signup: {
        crumb: "Sign up",
        title: "Create your page",
        subtitle: "Start with a free Klickt page.",
        submit: "Create account",
        switchText: "Already have an account?",
        switchLabel: "Log in",
        switchHref: "/login",
        passwordAutoComplete: "new-password",
    },
};

const FIELD_ORDER = {
    login: ["email", "password"],
    signup: ["firstName", "lastName", "email", "password", "confirmPassword"],
};

const subscribeToNothing = () => () => {};
const getSearch = () => window.location.search;
const getServerSearch = () => "";

function AuthForm({ mode }) {
    const router = useRouter();
    const copy = COPY[mode];
    const isSignup = mode === "signup";

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [touched, setTouched] = useState({});
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [infoMessage, setInfoMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isUrlErrorHidden, setIsUrlErrorHidden] = useState(false);

    const search = useSyncExternalStore(subscribeToNothing, getSearch, getServerSearch);
    const hasUrlError = new URLSearchParams(search).has("error");
    const shownError = errorMessage || (hasUrlError && !isUrlErrorHidden ? "Sign in failed. Try again." : "");

    const errors = validateAuth(mode, formData);
    const passwordChecks = getPasswordChecks(formData.password);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((current) => ({ ...current, [name]: value }));
    };

    const handleBlur = (event) => {
        const { name } = event.target;

        setTouched((current) => ({ ...current, [name]: true }));
    };

    /*
     * DOCU: Props shared by every field: value, visible error, and handlers
     * An error shows after the field is left or after the first submit.
     * @param {string} name - Field name in formData
     * @returns {Object} - Props for FormField
     *
     */
    const getFieldProps = (name) => ({
        id: name,
        value: formData[name],
        error: hasSubmitted || touched[name] ? errors[name] : "",
        onChange: handleChange,
        onBlur: handleBlur,
    });

    /*
     * DOCU: Validate, then log in or sign up with email and password
     * Focuses the first invalid field when validation fails.
     * Signup with email confirmation on shows a message instead of redirecting.
     * @param {Event} event - Form submit event
     *
     */
    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsUrlErrorHidden(true);
        setErrorMessage("");
        setInfoMessage("");
        setHasSubmitted(true);

        const firstInvalid = FIELD_ORDER[mode].find((name) => errors[name]);

        if (firstInvalid) {
            document.getElementById(firstInvalid)?.focus();
            return;
        }

        setIsLoading(true);

        try {
            const supabase = createClient();
            const email = formData.email.trim();
            const firstName = formData.firstName.trim();
            const lastName = formData.lastName.trim();

            const result = isSignup
                ? await supabase.auth.signUp({
                      email,
                      password: formData.password,
                      options: {
                          emailRedirectTo: `${window.location.origin}/auth/callback`,
                          data: {
                              first_name: firstName,
                              last_name: lastName,
                              full_name: `${firstName} ${lastName}`,
                          },
                      },
                  })
                : await supabase.auth.signInWithPassword({ email, password: formData.password });

            if (result.error) {
                setErrorMessage(result.error.message);
                return;
            }

            if (result.data.session) {
                router.push("/dashboard");
                router.refresh();
                return;
            }

            setInfoMessage("Check your email to confirm the account.");
        } catch (error) {
            setErrorMessage("Something went wrong. Try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogle = async () => {
        setIsUrlErrorHidden(true);
        setErrorMessage("");

        try {
            const supabase = createClient();
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: { redirectTo: `${window.location.origin}/auth/callback` },
            });

            if (error) {
                setErrorMessage(error.message);
            }
        } catch (error) {
            setErrorMessage("Something went wrong. Try again.");
        }
    };

    return (
        <main className="auth">
            <section className="auth__card">
                <nav className="auth__crumbs" aria-label="Breadcrumb">
                    <ol className="auth__crumb-list">
                        <li>
                            <Link href="/">Home</Link>
                        </li>
                        <li aria-current="page">{copy.crumb}</li>
                    </ol>
                </nav>

                <Link href="/" className="auth__brand" aria-label={`${SITE_NAME} home`}>
                    <span className="auth__logo">K</span>
                    <span className="auth__name">{SITE_NAME}</span>
                </Link>

                <h1 className="auth__title">{copy.title}</h1>
                <p className="auth__subtitle">{copy.subtitle}</p>

                <form className="auth__form" onSubmit={handleSubmit} noValidate>
                    {isSignup && (
                        <div className="auth__row">
                            <FormField {...getFieldProps("firstName")} label="First name" autoComplete="given-name" />
                            <FormField {...getFieldProps("lastName")} label="Last name" autoComplete="family-name" />
                        </div>
                    )}

                    <FormField
                        {...getFieldProps("email")}
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                    />

                    <FormField
                        {...getFieldProps("password")}
                        label="Password"
                        type="password"
                        autoComplete={copy.passwordAutoComplete}
                    >
                        {isSignup && <PasswordChecklist checks={passwordChecks} />}
                    </FormField>

                    {isSignup && (
                        <FormField
                            {...getFieldProps("confirmPassword")}
                            label="Confirm password"
                            type="password"
                            autoComplete="new-password"
                        />
                    )}

                    {shownError && (
                        <p className="auth__message auth__message--error" role="alert">
                            {shownError}
                        </p>
                    )}

                    {infoMessage && (
                        <p className="auth__message auth__message--info" role="status">
                            {infoMessage}
                        </p>
                    )}

                    <button type="submit" className="auth__submit" disabled={isLoading}>
                        {isLoading ? "Please wait..." : copy.submit}
                    </button>
                </form>

                <p className="auth__divider">or</p>

                <GoogleButton onClick={handleGoogle} />

                <p className="auth__legal">
                    Continuing means accepting the <Link href="/terms">Terms</Link> and the{" "}
                    <Link href="/privacy">Privacy Policy</Link>.
                </p>

                <p className="auth__switch">
                    {copy.switchText} <Link href={copy.switchHref}>{copy.switchLabel}</Link>
                </p>
            </section>
        </main>
    );
}

export default AuthForm;