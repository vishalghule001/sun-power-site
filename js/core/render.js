/* File: js/core/render.js */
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
