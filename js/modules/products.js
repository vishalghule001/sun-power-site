/* File: js/modules/products.js */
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
