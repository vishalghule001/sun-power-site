/* File: js/modules/contact.js */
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
