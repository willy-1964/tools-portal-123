// Light/dark theme, shared by every page.
// Loaded in <head> so the saved theme applies before the page is drawn.
(function () {
  const KEY = "theme";
  const root = document.documentElement;

  function savedTheme() {
    try {
      return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
    } catch {
      return null; // Storage is blocked, so nothing can be remembered.
    }
  }

  function apply(theme) {
    root.dataset.theme = theme;
    const button = document.querySelector(".theme-toggle");
    if (button) button.textContent = theme === "dark" ? "Light theme" : "Dark theme";
  }

  function sync() {
    apply(savedTheme() || root.dataset.theme);
  }

  sync();

  document.addEventListener("DOMContentLoaded", function () {
    sync();
    document.querySelector(".theme-toggle").addEventListener("click", function () {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(KEY, next);
      } catch {
        // The theme still changes for this page.
      }
      apply(next);
    });
  });

  // Catch up after the Back button, or a change made in another tab.
  window.addEventListener("pageshow", sync);
  window.addEventListener("storage", sync);
})();
