(function () {
  var products = window.ARIH_PRODUCTS || [];
  var cats = window.ARIH_CATEGORIES || {};

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function chilli(n) {
    if (!n) return '<span class="spice spice--mild">Mild</span>';
    var s = "";
    for (var i = 0; i < 3; i++) s += '<i class="' + (i < n ? "on" : "") + '"></i>';
    return '<span class="spice" aria-label="Spice level ' + n + ' of 3">' + s + "</span>";
  }

  function pack(p) {
    if (p.image) {
      return '<div class="pack pack--photo"><img src="' + esc(p.image) + '" alt="ARIH ' + esc(p.name) + '" loading="lazy"></div>';
    }
    var shape = p.category === "beverages" ? "pack--can" : p.category === "cup" ? "pack--cup" : "pack--bag";
    return (
      '<div class="pack ' + shape + '" style="--c1:' + p.colors[0] + ";--c2:" + p.colors[1] + '" aria-hidden="true">' +
      '<span class="pack__brand">ARIH</span>' +
      '<span class="pack__name">' + esc(p.name.replace(/^ARIH /, "")) + "</span>" +
      "</div>"
    );
  }

  function card(p) {
    var meta = [];
    if (p.weight) meta.push(esc(p.weight));
    if (p.mrp) meta.push("MRP ₹" + p.mrp);
    var badge = p.status === "available"
      ? '<span class="badge badge--live">Available now</span>'
      : '<span class="badge">Coming soon</span>';
    return (
      '<article class="card" id="' + esc(p.id) + '">' +
      pack(p) +
      '<div class="card__body">' + badge +
      "<h3>ARIH " + esc(p.name.replace(/^ARIH /, "")) + "</h3>" +
      "<p>" + esc(p.tagline) + "</p>" +
      '<div class="card__meta"><span>' + meta.join(" · ") + "</span>" + (p.category === "beverages" ? "" : chilli(p.spice)) + "</div>" +
      "</div></article>"
    );
  }

  var featured = document.getElementById("featured-products");
  if (featured) {
    featured.innerHTML = products.filter(function (p) { return p.featured; }).map(card).join("");
  }

  var catalogue = document.getElementById("catalogue");
  if (catalogue) {
    var html = "";
    Object.keys(cats).forEach(function (key) {
      var items = products.filter(function (p) { return p.category === key; });
      if (!items.length) return;
      html += '<section class="cat" id="cat-' + key + '"><div class="cat__head"><h2>' + esc(cats[key].title) +
        '</h2><p>' + esc(cats[key].note) + '</p></div><div class="grid">' + items.map(card).join("") + "</div></section>";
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
