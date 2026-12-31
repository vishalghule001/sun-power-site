/* File: js/modules/showcase.js */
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
