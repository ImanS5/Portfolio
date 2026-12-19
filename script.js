const root = document.documentElement;
const themeButton = document.querySelector("#theme-button");
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#site-nav");

const storedTheme = localStorage.getItem("demo-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", String(theme === "dark"));
}

applyTheme(storedTheme || (prefersDark ? "dark" : "light"));

themeButton.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("demo-theme", nextTheme);
  applyTheme(nextTheme);
});

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
