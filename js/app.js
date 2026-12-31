// File: js/app.js
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const B = DATA.business;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };
  let lang = LANG[store.get("sp-lang")] ? store.get("sp-lang") : "en";
  let category = "all";
  let google = null; // live rating, never stored
  const t = k => LANG[lang][k];
  const product = id => DATA.products.find(p => p.id === id);
  const openWA = text => window.open(`https://wa.me/${B.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");

  function renderProducts() {
    $("#filters").innerHTML = DATA.categories.map(c =>
      `<button type="button" class="pill" data-cat="${c}" aria-pressed="${c === category}">${t(c)}</button>`).join("");
    $("#grid").innerHTML = DATA.products.filter(p => category === "all" || p.cat === category).map(p =>
      `<article class="card">${p.image ? `<img src="${p.image}" alt="${p.name[lang]}" loading="lazy">` : `<span aria-hidden="true">${p.icon}</span>`}<h3>${p.name[lang]}</h3><p>${p.desc[lang]}</p>
       <button type="button" class="btn" data-product="${p.id}">${t("waCta")}</button></article>`).join("");
  }

  const modelName = id => `${product("vfd").name[lang]} ${id}`;

  function renderModels() {
    $("#models").hidden = !["all", "pump"].includes(category);
    $("#modelGrid").innerHTML = DATA.vfdModels.map(m => {
      const rows = [
        ["kw", `${m.kw} ${t("uKw")}`], ["amps", `${m.amps} ${t("uA")}`], ["ac", `${m.ac} ${t("uAc")}`],
        m.phase && ["phase", t("phase3")], ["hz", `${m.hz} ${t("uHz")}`], ["dc", `${m.dc} ${t("uDc")}`],
        ["out", `${m.out} ${t("uHz")}`], ["motor", t("motorVal")]
      ].filter(Boolean);
      return `<article class="card"><h4>${m.id}</h4><dl>${rows.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>
        <button type="button" class="btn" data-model="${m.id}">${t("waCta")}</button></article>`;
    }).join("");
  }

  const slides = DATA.products.filter(p => p.image);
  let slide = 0;

  function showSlide(i) {
    slide = i % slides.length;
    const p = slides[slide], img = $("#slideImg");
    img.src = p.image;
    img.alt = $("#slideName").textContent = p.name[lang];
    img.classList.remove("in"); void img.offsetWidth; img.classList.add("in");
    $$("#dots button").forEach((d, n) => d.setAttribute("aria-current", n === slide));
  }

  function renderShow() {
    $("#dots").innerHTML = slides.map((p, n) => `<button type="button" data-slide="${n}" aria-label="${p.name[lang]}"></button>`).join("");
    showSlide(slide);
    const names = DATA.products.map(p => `<span>${p.name[lang]}</span>`).join("");
    $("#ticker").innerHTML = names + names;
  }

  function render() {
    document.documentElement.lang = lang;
    document.title = B.name[lang];
    $('meta[name="description"]').content = t("description");
    const text = { brand: B.name[lang], trust: google?.userRatingCount
      ? `${t("trust").replace("{rating}", google.rating.toFixed(1)).replace("{reviews}", google.userRatingCount)} • Google Maps`
      : t("trust").split("• ")[1] };
    $$("[data-i18n]").forEach(el => el.textContent = text[el.dataset.i18n] ?? t(el.dataset.i18n));
    $$("[data-ph]").forEach(el => el.placeholder = t(el.dataset.ph));
    $$("[data-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.aria)));
    $$("[data-lang]").forEach(el => el.setAttribute("aria-pressed", el.dataset.lang === lang));

    const selected = $("#product").value;
    $("#product").innerHTML = `<option value="">${t("choose")}</option>` +
      DATA.products.map(p => `<option value="${p.id}">${p.name[lang]}</option>`).join("");
    $("#product").value = selected;

    $("#reasons").innerHTML = t("reasons").map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join("");
    const info = [
      ["owner", B.owner[lang]],
      ["phone", `<a href="tel:+${B.whatsapp}">${B.phone}</a>`],
      ["address", B.address[lang]],
      ["instagram", `<a href="${B.instagram}" target="_blank" rel="noopener noreferrer">${B.instagramHandle}</a>`],
      ["website", `<a href="https://${B.website}">${B.website}</a>`]
    ];
    $("#info").innerHTML = info.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`).join("");
    $("#map").src = `https://maps.google.com/maps?q=${B.lat},${B.lng}&z=15&hl=${lang}&output=embed`;
    $("#map").title = t("mapTitle");
    $("#copy").textContent = `© ${new Date().getFullYear()} ${B.name[lang]}. ${t("rights")}`;
    $$("small[data-err]").forEach(el => el.textContent = t(el.dataset.err));
    renderProducts();
    renderModels();
    renderShow();
  }

  function setError(id, key) {
    const msg = $(`#${id}-err`);
    $(`#${id}`).setAttribute("aria-invalid", !!key);
    if (key) msg.dataset.err = key; else delete msg.dataset.err;
    msg.textContent = key ? t(key) : "";
  }

  $("#form").addEventListener("submit", e => {
    e.preventDefault();
    const v = id => $(`#${id}`).value.trim();
    const errors = {
      name: v("name") ? "" : "errName",
      mobile: /^[6-9]\d{9}$/.test(v("mobile")) ? "" : "errMobile",
      email: !v("email") || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) ? "" : "errEmail",
      product: v("product") ? "" : "errProduct"
    };
    Object.entries(errors).forEach(([id, key]) => setError(id, key));
    const bad = Object.keys(errors).find(id => errors[id]);
    if (bad) return $(`#${bad}`).focus();
    const lines = [
      t("waProduct").replace("{product}", product(v("product")).name[lang]),
      `${t("fName")}: ${v("name")}`,
      `${t("fMobile")}: ${v("mobile")}`,
      v("email") && `${t("fEmail")}: ${v("email")}`,
      v("message") && `${t("fMessage")}: ${v("message")}`
    ];
    openWA(lines.filter(Boolean).join("\n"));
  });

  $("#form").addEventListener("input", e => setError(e.target.id, ""));
  $("#mobile").addEventListener("input", e => e.target.value = e.target.value.replace(/\D/g, ""));

  const closeMenu = () => { $("#menu").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false"); };

  document.addEventListener("click", e => {
    const el = e.target.closest("button, a");
    if (!el) return;
    if (el.dataset.lang) { lang = el.dataset.lang; store.set("sp-lang", lang); render(); }
    if (el.dataset.slide) showSlide(+el.dataset.slide);
    if (el.dataset.cat) { category = el.dataset.cat; renderProducts(); renderModels(); $(`[data-cat="${category}"]`).focus(); }
    if (el.dataset.product) openWA(t("waProduct").replace("{product}", product(el.dataset.product).name[lang]));
    if (el.dataset.model) openWA(t("waProduct").replace("{product}", modelName(el.dataset.model)));
    if (el.hasAttribute("data-wa")) openWA(t("waGeneral"));
    if (el.id === "theme") {
      const root = document.documentElement;
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      store.set("sp-theme", root.dataset.theme);
    }
    if (el.id === "burger") el.setAttribute("aria-expanded", $("#menu").classList.toggle("open"));
    if (el.closest("#menu")) closeMenu();
  });
  document.addEventListener("keydown", e => e.key === "Escape" && closeMenu());

  // Highlight the navigation link for the section in view
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) $$("#menu a").forEach(a => a.classList.toggle("active", a.hash === `#${en.target.id}`));
  }), { rootMargin: "-40% 0px -55% 0px" });
  $$("section").forEach(s => spy.observe(s));

  $$("[data-tel]").forEach(a => a.href = `tel:+${B.whatsapp}`);
  $("#mapLink").href = B.maps;
  $("#insta").href = B.instagram;
  render();

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => { if (!$(".show").matches(":hover, :focus-within")) showSlide(slide + 1); }, 4000);
  }

  if (B.placesApiKey) {
    fetch(`https://places.googleapis.com/v1/places/${B.placeId}?fields=rating,userRatingCount&key=${B.placesApiKey}`)
      .then(r => r.ok ? r.json() : null)
      .then(data => { google = data; render(); })
      .catch(() => {});
  }
})();
