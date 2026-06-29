/* =========================================================
   THEME.JS
   Light / Dark Mode
========================================================= */

const themeToggle = document.getElementById("theme-toggle");

const STORAGE_KEY = "portfolio-theme";

/* ==========================================
   Apply Theme
========================================== */

function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    localStorage.setItem(
        STORAGE_KEY,
        theme
    );

    if (theme === "dark") {

        themeToggle.textContent = "☀️";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to Light Mode"
        );

        themeToggle.setAttribute(
            "aria-pressed",
            "true"
        );

    }

    else {

        themeToggle.textContent = "🌙";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to Dark Mode"
        );

        themeToggle.setAttribute(
            "aria-pressed",
            "false"
        );

    }

}

/* ==========================================
   Get Initial Theme
========================================== */

function getInitialTheme() {

    const savedTheme = localStorage.getItem(
        STORAGE_KEY
    );

    if (savedTheme) {

        return savedTheme;

    }

    const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    return prefersDark ? "dark" : "light";

}

/* ==========================================
   Initialize Theme
========================================== */

applyTheme(
    getInitialTheme()
);

/* ==========================================
   Toggle Theme
========================================== */

themeToggle.addEventListener(
    "click",
    () => {

        const currentTheme =
            document.documentElement.getAttribute(
                "data-theme"
            );

        const newTheme =
            currentTheme === "dark"
                ? "light"
                : "dark";

        applyTheme(newTheme);

    }
);

/* ==========================================
   Listen for System Theme Changes
   (Only if user hasn't manually selected one)
========================================== */

window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (event) => {

        if (!localStorage.getItem(STORAGE_KEY)) {

            applyTheme(
                event.matches
                    ? "dark"
                    : "light"
            );

        }

    });