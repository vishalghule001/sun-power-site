/* File: js/app.js */
$$("[data-tel]").forEach(a => a.href = `tel:+${B.whatsapp}`);
$("#mapLink").href = B.maps;
$$("[data-insta]").forEach(a => a.href = B.instagram);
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
