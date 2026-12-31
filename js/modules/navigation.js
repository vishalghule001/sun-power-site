/* File: js/modules/navigation.js */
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
