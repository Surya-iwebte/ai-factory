const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

function validateLoginInput(input) {
    const credentials = input || {};
    const errors = {};

    const email = credentials.email == null ? '' : String(credentials.email).trim();
    if (email === '') {
        errors.email = 'Email is required';
    } else if (!EMAIL_PATTERN.test(email)) {
        errors.email = 'Enter a valid email address';
    }

    // Passwords are deliberately not trimmed because spaces may be valid characters.
    const password = credentials.password == null ? '' : String(credentials.password);
    if (password.length < MIN_PASSWORD_LENGTH) {
        errors.password = 'Password must be at least 8 characters';
    }

    return {
        valid: Object.keys(errors).length === 0,
        errors,
    };
}

// CommonJS export for Node; the same file also exposes the function on window when
// it is loaded in a browser via a plain <script> tag.
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateLoginInput };
} else if (typeof window !== 'undefined') {
    window.validateLoginInput = validateLoginInput;
} else {
    globalThis.validateLoginInput = validateLoginInput;
}
