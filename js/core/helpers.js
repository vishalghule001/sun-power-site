/* File: js/core/helpers.js */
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
