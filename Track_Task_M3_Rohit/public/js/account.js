
/* Track Task - Team CTRL - Milestone 4
   Account form feedback improvement:
   Show field errors instead of alert() popups.
   PHP still performs server-side validation. */

document.addEventListener("DOMContentLoaded", function () {
    // Focus the first field rejected by PHP.
    const firstServerError = document.querySelector(
        '.account-field [aria-invalid="true"]'
    );
    const loginServerError = document.getElementById("login-error");

    if (firstServerError) {
        firstServerError.focus();
    } else if (loginServerError) {
        const emailField = document.getElementById("loginEmail");
        if (emailField) emailField.focus();
    }

    // Show or hide passwords.
    document.querySelectorAll("[data-show-password]").forEach(function (toggle) {
        toggle.addEventListener("change", function () {
            const field = document.getElementById(
                toggle.dataset.showPassword
            );

            if (field) {
                field.type = toggle.checked ? "text" : "password";
            }
        });
    });

    const password = document.getElementById("pass");
    const strength = document.getElementById("password-strength");

    // Display password-strength feedback.
    function updateStrength() {
        if (!password || !strength) return;

        const value = password.value;
        let score = 0;

        if (value.length >= 8) score++;
        if (/[A-Z]/.test(value)) score++;
        if (/[a-z]/.test(value)) score++;
        if (/[0-9]/.test(value)) score++;
        if (/[^A-Za-z0-9]/.test(value)) score++;

        if (!value) {
            strength.textContent = "";
        } else if (score <= 2) {
            strength.textContent = "Password strength: Weak";
        } else if (score <= 4) {
            strength.textContent = "Password strength: Medium";
        } else {
            strength.textContent = "Password strength: Strong";
        }
    }

    if (password) {
        password.addEventListener("input", updateStrength);
    }

    // IDs shared with PHP error messages.
    const errorIds = {
        fullname: "name-error",
        email: "email-error",
        username: "username-error",
        pass: "pass-error",
        pass2: "pass2-error",
        loginEmail: "login-email-error",
        loginPassword: "login-password-error"
    };

    // Remove an error after the user corrects a field.
    function removeError(field) {
        const errorId = errorIds[field.id];
        const message = errorId && document.getElementById(errorId);

        if (message) {
            message.remove();
        }

        field.removeAttribute("aria-invalid");

        if (errorId) {
            const descriptions = (
                field.getAttribute("aria-describedby") || ""
            ).split(/\s+/).filter(function (id) {
                return id && id !== errorId;
            });

            if (descriptions.length) {
                field.setAttribute(
                    "aria-describedby",
                    descriptions.join(" ")
                );
            } else {
                field.removeAttribute("aria-describedby");
            }
        }
    }

    // Display an accessible error beside its field.
    function showError(field, message) {
        removeError(field);

        const error = document.createElement("p");

        error.id = errorIds[field.id];
        error.className = "error account-validation-error";
        error.setAttribute("role", "alert");
        error.textContent = message;

        field.closest(".account-field").appendChild(error);

        field.setAttribute("aria-invalid", "true");

        const previous = field.getAttribute("aria-describedby") || "";

        field.setAttribute(
            "aria-describedby",
            (previous + " " + error.id).trim()
        );
    }

    // Clear old feedback when an input changes.
    document.querySelectorAll(
        '.account-field input:not([type="checkbox"])'
    ).forEach(function (field) {
        field.addEventListener("input", function () {
            removeError(field);

            // Remove a previous generic login error.
            const general = document.getElementById("login-error");

            if (general) {
                general.remove();

                document.querySelectorAll(
                    '#loginForm [aria-describedby~="login-error"]'
                ).forEach(function (input) {
                    const ids = (
                        input.getAttribute("aria-describedby") || ""
                    ).split(/\s+/).filter(function (id) {
                        return id && id !== "login-error";
                    });

                    if (ids.length) {
                        input.setAttribute(
                            "aria-describedby",
                            ids.join(" ")
                        );
                    } else {
                        input.removeAttribute("aria-describedby");
                    }
                });
            }
        });
    });

    // Validate fields and focus the first invalid input.
    function validate(checks) {
        let firstInvalid = null;

        checks.forEach(function (check) {
            const field = document.getElementById(check.id);

            removeError(field);

            const message = check.validate(field);

            if (message) {
                showError(field, message);

                if (!firstInvalid) {
                    firstInvalid = field;
                }
            }
        });

        if (firstInvalid) {
            firstInvalid.focus();
            return false;
        }

        return true;
    }

    // Login form validation.
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            const valid = validate([
                {
                    id: "loginEmail",
                    validate: function (field) {
                        if (
                            !field.value.trim() ||
                            field.value.length > 254 ||
                            !field.checkValidity()
                        ) {
                            return "Enter a valid email address.";
                        }
                        return "";
                    }
                },
                {
                    id: "loginPassword",
                    validate: function (field) {
                        return !field.value
                            ? "Enter your password."
                            : "";
                    }
                }
            ]);

            if (!valid) {
                event.preventDefault();
            }
        });
    }

    // Registration form validation.
    const registrationForm = document.getElementById("regForm");

    if (registrationForm) {
        registrationForm.addEventListener("submit", function (event) {
            const valid = validate([
                {
                    id: "fullname",
                    validate: function (field) {
                        const length = Array.from(
                            field.value.trim()
                        ).length;

                        return length < 2 || length > 50
                            ? "Full Name must be between 2 and 50 characters."
                            : "";
                    }
                },
                {
                    id: "email",
                    validate: function (field) {
                        return !field.value.trim() ||
                            field.value.length > 254 ||
                            !field.checkValidity()
                            ? "Enter a valid email address."
                            : "";
                    }
                },
                {
                    id: "username",
                    validate: function (field) {
                        return !/^[A-Za-z0-9_]{4,20}$/.test(
                            field.value.trim()
                        )
                            ? "Username must be 4–20 letters, numbers, or underscores."
                            : "";
                    }
                },
                {
                    id: "pass",
                    validate: function (field) {
                        return field.value.length < 8 ||
                            field.value.length > 64 ||
                            !/[A-Z]/.test(field.value) ||
                            !/[0-9]/.test(field.value)
                            ? "Use 8–64 characters with a capital letter and a number."
                            : "";
                    }
                },
                {
                    id: "pass2",
                    validate: function (field) {
                        return !field.value ||
                            field.value !== document.getElementById("pass").value
                            ? "Passwords must match."
                            : "";
                    }
                }
            ]);

            if (!valid) {
                event.preventDefault();
            }
        });

        // Reset removes displayed errors and restores password fields.
        registrationForm.addEventListener("reset", function () {
            registrationForm.querySelectorAll(
                '.account-field input:not([type="checkbox"])'
            ).forEach(removeError);

            if (strength) {
                strength.textContent = "";
            }

            document.querySelectorAll(
                "[data-show-password]"
            ).forEach(function (toggle) {
                toggle.checked = false;

                const field = document.getElementById(
                    toggle.dataset.showPassword
                );

                if (field) {
                    field.type = "password";
                }
            });
        });
    }
});
