export const PASSWORD_MIN_LENGTH = 8;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/*
 * DOCU: Check each password rule for the live checklist
 * @param {string} password - Current password value
 * @returns {{length: boolean, letterAndNumber: boolean}} - Result per rule
 *
 */
export function getPasswordChecks(password) {
    return {
        length: password.length >= PASSWORD_MIN_LENGTH,
        letterAndNumber: /[A-Za-z]/.test(password) && /\d/.test(password),
    };
}

/*
 * DOCU: Validate the login or signup form
 * @param {string} mode - "login" or "signup"
 * @param {Object} values - Form values (firstName, lastName, email, password, confirmPassword)
 * @returns {Object} - Error message per field name. Empty when all fields are valid.
 *
 */
export function validateAuth(mode, values) {
    const errors = {};
    const email = values.email.trim();

    if (mode === "signup") {
        if (!values.firstName.trim()) {
            errors.firstName = "Enter your first name.";
        }

        if (!values.lastName.trim()) {
            errors.lastName = "Enter your last name.";
        }
    }

    if (!email) {
        errors.email = "Enter your email address.";
    } else if (!EMAIL_PATTERN.test(email)) {
        errors.email = "Enter a valid email address.";
    }

    if (!values.password) {
        errors.password = mode === "signup" ? "Create a password." : "Enter your password.";
    } else if (mode === "signup") {
        const checks = getPasswordChecks(values.password);

        if (!checks.length || !checks.letterAndNumber) {
            errors.password = "Password does not meet the requirements.";
        }
    }

    if (mode === "signup") {
        if (!values.confirmPassword) {
            errors.confirmPassword = "Re-enter your password.";
        } else if (values.confirmPassword !== values.password) {
            errors.confirmPassword = "Passwords do not match.";
        }
    }

    return errors;
}

export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 30;

const RESERVED_USERNAMES = [
    "login",
    "signup",
    "dashboard",
    "auth",
    "api",
    "admin",
    "settings",
    "analytics",
    "files",
    "privacy",
    "terms",
    "support",
    "www",
];

/*
 * DOCU: Validate a username
 * @param {string} username - Username in lowercase
 * @returns {string} - Error message, or an empty string when valid
 *
 */
export function validateUsername(username) {
    if (username.length < USERNAME_MIN_LENGTH) {
        return `Use at least ${USERNAME_MIN_LENGTH} characters.`;
    }

    if (username.length > USERNAME_MAX_LENGTH) {
        return `Use at most ${USERNAME_MAX_LENGTH} characters.`;
    }

    if (RESERVED_USERNAMES.includes(username)) {
        return "That username is reserved.";
    }

    return "";
}