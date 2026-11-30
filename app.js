/* SANITEX — carrousel hero, section « Près de chez vous », recherche produits */
(function () {
  "use strict";
  var C = window.SANITEX, SX = window.SX, $ = SX.$, $$ = SX.$$, esc = SX.esc, icon = SX.icon;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Carrousel ---------- */
  var hero = $("#hero");
  if (hero) {
    var slides = $$(".slide", hero), dots = $(".dots", hero), i = 0, timer;
    slides.forEach(function (s, n) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Diapositive " + (n + 1));
      b.addEventListener("click", function () { go(n); restart(); }); dots.appendChild(b);
    });
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle("on", k === i); s.setAttribute("aria-hidden", k !== i); });
      $$("button", dots).forEach(function (d, k) { d.classList.toggle("on", k === i); d.setAttribute("aria-current", k === i); });
    }
    function restart() { clearInterval(timer); if (!reduce) timer = setInterval(function () { go(i + 1); }, 6500); }
    $(".prev", hero).addEventListener("click", function () { go(i - 1); restart(); });
    $(".next", hero).addEventListener("click", function () { go(i + 1); restart(); });
    hero.addEventListener("mouseenter", function () { clearInterval(timer); });
    hero.addEventListener("mouseleave", restart);
    var sx = 0;
    hero.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", function (e) { var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 45) { go(i + (d < 0 ? 1 : -1)); restart(); } });
    go(0); restart();
  }

  /* ---------- Près de chez vous ---------- */
  var root = $("#stores");
  if (root) {
    var list = $("#storeList", root), frame = $("#mapFrame", root), cap = $("#mapCap", root), fbox = $("#filters", root);
    var commune = "Toutes", selected = null;

    function place(s) { return s.address + ", " + s.commune + ", " + C.maps.city; }
    function destination(s) { return (s.lat != null && s.lng != null) ? s.lat + "," + s.lng : place(s); }
    function dirUrl(s) { return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(destination(s)) + "&travelmode=driving"; }
    function embed(q, zoom) {
      var k = C.maps.embedKey;
      if (k) return "https://www.google.com/maps/embed/v1/place?key=" + encodeURIComponent(k) + "&q=" + encodeURIComponent(q) + "&zoom=" + zoom + "&language=fr";
      return "https://www.google.com/maps?q=" + encodeURIComponent(q) + "&z=" + zoom + "&hl=fr&output=embed";
    }
    function setMap(q, zoom, label) {
      var u = embed(q, zoom);
      if (frame.getAttribute("src") !== u) frame.setAttribute("src", u);
      cap.innerHTML = label;
    }
    function visible() { return C.stores.filter(function (s) { return commune === "Toutes" || s.commune === commune; }); }

    function renderFilters() {
      fbox.innerHTML = ["Toutes"].concat(C.communes).map(function (c) {
        return '<button type="button" aria-pressed="' + (c === commune) + '" data-c="' + esc(c) + '">' + esc(c) + "</button>";
      }).join("");
    }
    function renderList() {
      var v = visible();
      if (!v.length) { list.innerHTML = '<p class="empty">Aucun point de vente référencé pour cette commune pour le moment.</p>'; return; }
      list.innerHTML = v.map(function (s, n) {
        var on = selected === s.id;
        return '<article class="store" data-id="' + s.id + '" aria-pressed="' + on + '" tabindex="0" role="button" aria-label="Voir ' + esc(s.name) + " sur la carte\">" +
          '<span class="num">' + String(s.id).padStart(2, "0") + "</span>" +
          '<div><b>' + esc(s.name) + '</b><span class="addr">' + icon("pin", "ico18") + esc(s.address) + ", " + esc(s.commune) + "</span></div>" +
          '<div class="row"><span class="pill">' + esc(s.commune) + '</span><a class="itin" href="' + dirUrl(s) + '" target="_blank" rel="noopener noreferrer" aria-label="Itinéraire vers ' + esc(s.name) + '">' + icon("nav", "ico18") + "Itinéraire</a></div></article>";
      }).join("");
    }
    function overview() {
      var q = commune === "Toutes" ? C.maps.city : commune + ", " + C.maps.city;
      setMap(q, commune === "Toutes" ? 11 : 13, '<b>' + (commune === "Toutes" ? "Kinshasa" : esc(commune)) + "</b> · " + visible().length + " point(s) de vente");
    }
    function select(id) {
      var s = C.stores.filter(function (x) { return x.id === id; })[0]; if (!s) return;
      selected = id;
      $$(".store", list).forEach(function (el) { el.setAttribute("aria-pressed", +el.getAttribute("data-id") === id); });
      var q = (s.lat != null && s.lng != null) ? s.lat + "," + s.lng : place(s);
      setMap(q, 16, '<b>' + esc(s.name) + "</b><br>" + esc(s.address) + ", " + esc(s.commune));
    }

    fbox.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      commune = b.getAttribute("data-c"); selected = null;
      renderFilters(); renderList(); overview();
    });
    list.addEventListener("click", function (e) {
      if (e.target.closest(".itin")) return;
      var el = e.target.closest(".store"); if (el) select(+el.getAttribute("data-id"));
    });
    list.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("store")) { e.preventDefault(); select(+e.target.getAttribute("data-id")); }
    });
    renderFilters(); renderList(); overview();
    var tn = $("#tempNote"); if (tn && !C.storesAreTemporary) tn.hidden = true;
  }

  /* ---------- Recherche produits ---------- */
  var res = $("#searchResults");
  if (res) {
    var q = (new URLSearchParams(location.search).get("q") || "").trim().toLowerCase();
    var input = $("#pq"); if (input) input.value = q;
    function run(term) {
      var out = C.products.filter(function (p) { return !term || (p.name + " " + p.desc + " " + p.size + " " + p.cat + " " + p.tag).toLowerCase().indexOf(term) > -1; });
      res.innerHTML = out.length ? out.map(SX.productCard).join("") : '<p class="empty">Aucun produit ne correspond à « ' + esc(term) + " ». Essayez « couches » ou « serviettes ».</p>";
      SX.reveal();
    }
    var h = location.hash.replace('#',''); if (!q && (h === 'couches' || h === 'serviettes')) { q = h; if (input) input.value = h; $$('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-filter') === h); }); }
    run(q);
    var f = $("#pform"); if (f) f.addEventListener("submit", function (e) { e.preventDefault(); var t = input.value.trim().toLowerCase(); history.replaceState(null, "", t ? "?q=" + encodeURIComponent(t) : location.pathname); run(t); });
    $$("[data-filter]").forEach(function (b) { b.addEventListener("click", function () { $$("[data-filter]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); input.value = b.getAttribute("data-filter"); run(input.value.toLowerCase()); }); });
  }
})();
