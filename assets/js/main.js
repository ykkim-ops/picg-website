(function () {
  var products = window.ARIH_PRODUCTS || [];
  var cats = window.ARIH_CATEGORIES || {};

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function spice(n) {
    if (n == null) return "";
    if (!n) return "<span>spice: mild</span>";
    var s = "";
    for (var i = 0; i < 3; i++) s += i < n ? "●" : "○";
    return "<span>spice: " + s + "</span>";
  }

  // Pack shot for bag noodles; coming-soon items stay text-only by design.
  function card(p) {
    var meta = [];
    if (p.weight) meta.push(esc(p.weight));
    if (p.mrp) meta.push("MRP ₹" + p.mrp);
    var media = p.image
      ? '<div class="card__img"><img src="' + esc(p.image) + '" alt="ARIH ' + esc(p.name) + ' noodles pack" loading="lazy" onerror="this.parentNode.classList.add(\'is-empty\');this.remove()"><span class="card__ph">ARIH<br>' + esc(p.name) + "</span></div>"
      : '<div class="card__img is-soon"><span class="soon">coming<br>soon</span></div>';
    return (
      '<article class="card' + (p.status === "coming" ? " card--soon" : "") + '" id="' + esc(p.id) + '">' + media +
      '<div class="card__body">' +
      '<p class="mono kr">' + esc(p.kr || "") + "</p>" +
      "<h3>" + esc(p.name) + "</h3>" +
      '<p class="card__tag">' + esc(p.tagline) + "</p>" +
      '<p class="mono card__meta">' + (p.status === "coming" ? "<span>— coming soon</span>" : "<span>" + meta.join(" · ") + "</span>" + spice(p.spice)) + "</p>" +
      "</div></article>"
    );
  }

  function render(el, list) { if (el) el.innerHTML = list.map(card).join(""); }

  render(document.getElementById("pillow-products"), products.filter(function (p) { return p.category === "pillow"; }));
  render(document.getElementById("soon-products"), products.filter(function (p) { return p.status === "coming" && p.category !== "pillow"; }));

  var catalogue = document.getElementById("catalogue");
  if (catalogue) {
    var html = "";
    Object.keys(cats).forEach(function (key) {
      var items = products.filter(function (p) { return p.category === key; });
      if (!items.length) return;
      html += '<section class="cat" id="cat-' + key + '"><div class="cat__head"><span class="mono">' + esc(cats[key].num) +
        '</span><h2>' + esc(cats[key].title) + '</h2><p class="mono">' + esc(cats[key].note) + '</p></div><div class="grid">' +
        items.map(card).join("") + "</div></section>";
    });
    catalogue.innerHTML = html;
  }

  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
