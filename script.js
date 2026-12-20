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

// Journal helpers: active TOC tracking, citation highlight, lightbox, and table sort
(function () {
  const tocLinks = Array.from(document.querySelectorAll(".table-of-contents a[href^='#']"));
  const sections = tocLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          tocLinks.forEach((a) => a.classList.remove("is-active"));
          const active = document.querySelector(`.table-of-contents a[href="#${entry.target.id}"]`);
          if (active) active.classList.add("is-active");
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Highlight target citation or figure when jumped to via hash/hyperlink
  function highlightTarget() {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("target-flash");
    void el.offsetWidth;
    el.classList.add("target-flash");
  }
  window.addEventListener("hashchange", highlightTarget);
  highlightTarget();

  // Lightweight lightbox for figures
  const dialog = document.createElement("dialog");
  dialog.className = "paper-lightbox";
  dialog.innerHTML = `
    <form method="dialog">
      <button type="submit" class="lightbox-close" aria-label="Close image">Close ×</button>
    </form>
    <img alt="">
    <p class="lightbox-caption"></p>
  `;
  document.body.appendChild(dialog);

  document.addEventListener("click", (e) => {
    const img = e.target.closest("figure img");
    if (!img) return;
    const fig = img.closest("figure");
    const cap = fig ? fig.querySelector("figcaption")?.textContent || img.alt : img.alt;
    dialog.querySelector("img").src = img.currentSrc || img.src;
    dialog.querySelector("img").alt = img.alt;
    dialog.querySelector(".lightbox-caption").textContent = cap;
    dialog.showModal();
  });

  // Sortable tables via [data-sortable]
  document.querySelectorAll("table[data-sortable] th[data-col]").forEach((th) => {
    th.style.cursor = "pointer";
    th.addEventListener("click", () => {
      const table = th.closest("table");
      const tbody = table.querySelector("tbody");
      const idx = Number(th.dataset.col);
      const asc = th.dataset.dir !== "asc";
      table.querySelectorAll("th[data-col]").forEach((h) => delete h.dataset.dir);
      th.dataset.dir = asc ? "asc" : "desc";

      const rows = Array.from(tbody.querySelectorAll("tr"));
      rows.sort((a, b) => {
        const av = a.children[idx]?.textContent.trim() ?? "";
        const bv = b.children[idx]?.textContent.trim() ?? "";
        const an = Number(av);
        const bn = Number(bv);
        const cmp = !Number.isNaN(an) && !Number.isNaN(bn) ? an - bn : av.localeCompare(bv);
        return asc ? cmp : -cmp;
      });
      rows.forEach((r) => tbody.appendChild(r));
    });
  });

  // Copy BibTeX button
  const bibBtn = document.querySelector("[data-copy-bibtex]");
  if (bibBtn) {
    bibBtn.addEventListener("click", async () => {
      const pre = document.querySelector("#bibtex-block");
      if (!pre) return;
      await navigator.clipboard.writeText(pre.textContent.trim());
      const prev = bibBtn.textContent;
      bibBtn.textContent = "Copied BibTeX";
      setTimeout(() => (bibBtn.textContent = prev), 1500);
    });
  }
})();