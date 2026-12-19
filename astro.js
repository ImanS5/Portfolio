const astroArchive = window.ASTRO_ARCHIVE || [];
const astroContainer = document.querySelector("#astro-archive");

function formatDate(date) {
  if (/^\d{4}$/.test(date)) return date;
  if (/^\d{4}-\d{2}$/.test(date)) {
    const [year, month] = date.split("-");
    const label = new Date(Number(year), Number(month) - 1, 1).toLocaleDateString("en-GB", {
      year: "numeric",
      month: "long"
    });
    return label;
  }
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function valueOrPending(value) {
  return value && value.trim() ? value : "Details pending";
}

function renderCapture(capture) {
  const date = formatDate(capture.date);
  const pending = valueOrPending(capture.system) === "Details pending";
  const iteration = capture.iteration ? ` · Iteration ${capture.iteration}` : "";
  return `
    <article class="astro-capture">
      <figure>
        <img src="${capture.image}" alt="${capture.alt}" loading="lazy">
        <figcaption><time datetime="${capture.date}">${date}</time></figcaption>
      </figure>
      <div class="astro-capture-body">
        <p class="astro-capture-label">${pending ? "Equipment details pending" : capture.system}${iteration}</p>
        <dl class="astro-meta">
          <div><dt>Telescope / lens</dt><dd>${valueOrPending(capture.telescope)}</dd></div>
          <div><dt>Camera</dt><dd>${valueOrPending(capture.camera)}</dd></div>
          <div><dt>Mount / tracking</dt><dd>${valueOrPending(capture.mount)}</dd></div>
          <div><dt>Exposure</dt><dd>${valueOrPending(capture.exposure)}</dd></div>
          <div><dt>Processing</dt><dd>${valueOrPending(capture.processing)}</dd></div>
        </dl>
        <p class="astro-note">${capture.notes || ""}</p>
      </div>
    </article>
  `;
}

if (astroContainer) {
  astroContainer.innerHTML = astroArchive.map((target) => `
    <section class="astro-target">
      <header>
        <p class="section-number">${target.catalog}</p>
        <h2>${target.target}</h2>
        <p>${target.captures.length} ${target.captures.length === 1 ? "capture" : "captures"} in the archive</p>
      </header>
      <div class="astro-captures">
        ${target.captures.slice().sort((a, b) => a.date.localeCompare(b.date)).map(renderCapture).join("")}
      </div>
    </section>
  `).join("");
}
