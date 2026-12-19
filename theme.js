/* jshint esversion: 6, browser: true */

/* SHARED DARK MODE

   This file is loaded in the <head> of every page (not at the end of
   <body>). That way the saved theme is applied BEFORE the page is drawn,
   so dark-mode users no longer see a flash of the light theme. */

(function () {

    const html = document.documentElement;
    const STORAGE_KEY = "emeraldTheme";

    // localStorage can be blocked (e.g. private browsing), so wrap it.
    function getSavedTheme() {
        try {
            return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
        } catch (error) {
            return "light";
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (error) {
            // Theme still changes; it just won't be remembered.
        }
    }

    // 1. Apply the saved theme straight away (runs before <body> exists).
    html.setAttribute("data-bs-theme", getSavedTheme());


    // 2. Once the page has loaded, connect the toggle button.
    document.addEventListener("DOMContentLoaded", () => {

        const button = document.getElementById("themeToggleBtn");
        if (!button) return;

        function updateButton(theme) {
            button.setAttribute("aria-pressed", String(theme === "dark"));

            button.querySelector("i").className =
                theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";

            button.querySelector(".theme-label").textContent =
                theme === "dark" ? "Light Mode" : "Dark Mode";
        }

        updateButton(html.getAttribute("data-bs-theme"));

        button.addEventListener("click", () => {
            const theme =
                html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";

            html.setAttribute("data-bs-theme", theme);
            updateButton(theme);
            saveTheme(theme);
        });
    });

})();
