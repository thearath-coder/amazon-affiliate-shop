(() => {
  const cfg = window.SHOP_CONFIG;
  const products = window.PRODUCTS;
  const cats = window.CATEGORIES;
  const $ = (s) => document.querySelector(s);

  const state = { cat: "all", q: "", sort: "featured" };

  // ── Affiliate link builder ──
  function amazonUrl(p) {
    const base = `https://${cfg.amazonDomain}`;
    const tag = encodeURIComponent(cfg.associateTag);
    return p.asin
      ? `${base}/dp/${encodeURIComponent(p.asin)}?tag=${tag}`
      : `${base}/s?k=${encodeURIComponent(p.query || p.name)}&tag=${tag}`;
  }

  // ── Static content from config ──
  document.title = `${cfg.siteName} — Curated Picks on Amazon`;
  $("#brand-link").textContent = cfg.siteName;
  $("#hero-tagline").textContent = cfg.tagline;
  $("#footer-name").textContent = cfg.siteName;
  if (/YOUR-TAG/i.test(cfg.associateTag)) {
    $("#setup-banner").hidden = false;
    console.warn("Set your Amazon Associates tag in config.js");
  }

  // ── Category chips ──
  const chipsEl = $("#chips");
  [{ id: "all", label: "All" }, ...cats].forEach((c) => {
    const b = document.createElement("button");
    b.className = "chip";
    b.type = "button";
    b.id = `chip-${c.id}`;
    b.setAttribute("role", "tab");
    b.dataset.cat = c.id;
    b.textContent = c.label;
    b.addEventListener("click", () => { state.cat = c.id; render(); });
    chipsEl.appendChild(b);
  });

  $("#search").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });

  // ── Render ──
  function card(p) {
    const label = cats.find((c) => c.id === p.cat)?.label || "";
    const el = document.createElement("article");
    el.className = "card";
    const photo = p.image
      ? `background-image:url('${p.image}');background-size:cover;background-position:center`
      : `background-image:url('images/${p.cat}.jpg');background-size:${(p.img?.zoom || 1) * 100}%;background-position:${p.img?.x ?? 50}% ${p.img?.y ?? 50}%`;
    el.innerHTML = `
      <div class="photo" role="img" aria-label="${p.name}" style="${photo}">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      </div>
      <div class="body">
        <p class="cat">${label}</p>
        <h3>${p.name}</h3>
        <p class="blurb">${p.blurb}</p>
        <a class="btn btn-amazon" id="buy-${p.id}" href="${amazonUrl(p)}"
           target="_blank" rel="sponsored nofollow noopener noreferrer"
           aria-label="View ${p.name} on Amazon (opens in a new tab)">
          View on Amazon <span aria-hidden="true">→</span>
        </a>
      </div>`;
    return el;
  }

  function render() {
    chipsEl.querySelectorAll(".chip").forEach((c) => {
      const on = c.dataset.cat === state.cat;
      c.classList.toggle("active", on);
      c.setAttribute("aria-selected", on);
    });

    let list = products.filter((p) =>
      (state.cat === "all" || p.cat === state.cat) &&
      (!state.q || `${p.name} ${p.blurb} ${p.cat}`.toLowerCase().includes(state.q)));
    if (state.sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (state.sort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name));

    const grid = $("#grid");
    grid.replaceChildren(...list.map(card));
    $("#empty").hidden = list.length > 0;
    $("#count").textContent = `${list.length} ${list.length === 1 ? "product" : "products"}`;
  }

  render();
})();
