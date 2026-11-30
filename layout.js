/* SANITEX — en-tête, barre d'actualités, pied de page, animations. Données : config.js */
(function () {
  "use strict";
  var C = window.SANITEX;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Icônes Lucide (trait 1.5, une seule famille) ---------- */
  var L = {
    megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    nav: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    drops: '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
    factory: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1M12 18h1M7 18h1"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    pkg: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
  };
  function icon(n, cls) {
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + L[n] + "</svg>";
  }
  /* Logos de marque (glyphes pleins) */
  var B = {
    instagram: '<path fill-rule="evenodd" d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4ZM12 6.9a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2Zm0 2a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm5.3-2.7a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"/>',
    facebook: '<path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',
    whatsapp: '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>'
  };
  var SOC = [
    { k: "instagram", label: "Instagram Sanitex Rdc", cls: "ig" },
    { k: "facebook", label: "Facebook Sanitex Rdc", cls: "fb" },
    { k: "whatsapp", label: "WhatsApp Sanitex", cls: "wa" }
  ];
  function brand(k) {
    return '<svg class="social-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + B[k] + "</svg>";
  }
  function socials(wrapCls, linkFn) {
    return SOC.map(function (s) {
      return '<a class="' + s.cls + '" href="' + C.social[s.k] + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.label + '">' + brand(s.k) + "</a>";
    }).join("");
  }
  window.SX = { icon: icon, brand: brand, $: function (s, r) { return (r || document).querySelector(s); }, $$: function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); } };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  window.SX.esc = esc;

  var page = (location.pathname.split("/").pop() || "index.html");
  function cur(h) { return h === page || (page === "" && h === "index.html") ? ' aria-current="page"' : ""; }

  /* ---------- En-tête ---------- */
  var top = document.getElementById("site-top");
  if (top) {
    var items = C.news.map(function (t) { return '<span class="ticker-item">' + esc(t) + "</span>"; }).join("");
    top.innerHTML =
      '<a class="skip" href="#main">Aller au contenu</a>' +
      '<div class="topbar"><div class="wrap">' +
        '<span class="badge-news">' + icon("megaphone", "ico18") + "Actualités</span>" +
        '<div class="ticker" role="marquee" aria-label="Actualités Sanitex"><div class="ticker-track" id="tickTrack"><div class="tg">' + items + '</div></div></div>' +
        '<div class="socials">' + socials() + "</div>" +
      "</div></div>" +
      '<header class="site-header"><div class="wrap head-main">' +
        '<a class="logo" href="index.html" aria-label="Sanitex, accueil"><span class="logo-badge"><img src="' + C.images.logo + '" alt="" width="56" height="56"></span>' +
          '<span class="logo-text"><b>Sanitex</b><small>' + esc(C.slogan) + "</small></span></a>" +
        '<form class="search" role="search" action="produits.html" method="get"><input type="search" name="q" placeholder="Rechercher un produit : couches, serviettes…" aria-label="Rechercher un produit"><button type="submit" aria-label="Lancer la recherche">' + icon("search") + "</button></form>" +
        '<div class="head-actions">' +
          '<a href="ou-acheter.html">' + icon("pin") + "<span>Où acheter</span></a>" +
          '<a href="contact.html">' + icon("mail") + "<span>Contact</span></a>" +
          '<a href="tel:' + C.phoneTel + '">' + icon("phone") + "<span>Appeler</span></a>" +
        "</div>" +
        '<button class="burger" id="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mainnav">' + icon("menu") + "</button>" +
      "</div>" +
      '<nav class="nav" id="mainnav" aria-label="Navigation principale"><div class="wrap"><ul>' +
        C.nav.map(function (n) { return '<li><a href="' + n.href + '"' + cur(n.href) + ">" + n.label + "</a></li>"; }).join("") +
      '<li class="nav-search"><form class="search" role="search" action="produits.html" method="get"><input type="search" name="q" placeholder="Rechercher un produit…" aria-label="Rechercher un produit"><button type="submit" aria-label="Lancer la recherche">' + icon("search") + "</button></form></li>" +
      "</ul></div></nav></header>";

    var burger = document.getElementById("burger"), nav = document.getElementById("mainnav");
    burger.addEventListener("click", function () {
      var o = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", o);
      burger.innerHTML = icon(o ? "close" : "menu");
    });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.innerHTML = icon("menu"); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) burger.click(); });

    /* défilement continu à ~40 px/s, sans coupure */
    var track = document.getElementById("tickTrack"), group = track.firstChild;
    var box = track.parentNode;
    function buildTicker() {
      track.innerHTML = ""; group = document.createElement("div"); group.className = "tg"; group.style.display = "flex"; group.innerHTML = items;
      track.appendChild(group);
      var n = 0;
      while (group.scrollWidth < box.clientWidth * 1.2 && n < 8) { group.insertAdjacentHTML("beforeend", items); n++; }
      var clone = group.cloneNode(true); clone.setAttribute("aria-hidden", "true"); track.appendChild(clone);
      track.style.setProperty("--dur", (group.scrollWidth / 40).toFixed(1) + "s");
    }
    buildTicker();
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(buildTicker, 250); });
  }

  /* ---------- Pied de page ---------- */
  var ft = document.getElementById("site-footer");
  if (ft) {
    function list(a) { return "<ul>" + a.map(function (n) { return '<li><a href="' + n.href + '">' + n.label + "</a></li>"; }).join("") + "</ul>"; }
    ft.innerHTML =
      '<footer class="footer"><div class="wrap"><div class="f-grid">' +
        '<div><a class="logo" href="index.html" aria-label="Sanitex, accueil"><span class="logo-badge"><img src="' + C.images.logo + '" alt="" width="56" height="56" loading="lazy"></span><span class="logo-text"><b>Sanitex</b><small>Kinshasa · RDC</small></span></a>' +
          '<p class="f-slogan">«\u00a0' + esc(C.slogan) + "\u00a0»</p>" +
          '<div class="f-socials">' + socials() + "</div></div>" +
        "<div><h3>Découvrir</h3>" + list(C.footerDiscover) + "</div>" +
        "<div><h3>Vous aider</h3>" + list(C.footerHelp) + "</div>" +
        '<div><h3>Contact</h3><div class="f-contact">' +
          '<a class="fc" href="tel:' + C.phoneTel + '"><span class="ib">' + icon("phone") + '</span><div><small>Téléphone</small><span>' + esc(C.phone) + "</span></div></a>" +
          '<a class="fc" href="mailto:' + C.email + '"><span class="ib">' + icon("mail") + '</span><div><small>E-mail</small><span>' + esc(C.email) + "</span></div></a>" +
          '<div class="fc"><span class="ib">' + icon("pin") + '</span><div><small>Localisation</small><span>' + esc(C.location) + "</span></div></div>" +
        "</div></div>" +
      '</div><div class="f-bottom"><span>' + esc(C.copyright) + '</span><nav aria-label="Liens légaux"><a href="mentions-legales.html">Mentions légales</a><a href="confidentialite.html">Politique de confidentialité</a></nav></div></div></footer>' +
      '<div class="toast" id="toast" role="status"></div>';
  }

  /* ---------- Produits : rendu partagé ---------- */
  var IMG = { "couches-small": "assets/images/p-small.jpg", "couches-medium": "assets/images/p-medium.jpg", "serviettes-240": "assets/images/p-pad240.jpg", "serviettes-280": "assets/images/p-pad280.jpg" };
  window.SX.productCard = function (p) {
    return '<article class="pcard rv"><div class="ph"><img src="' + IMG[p.id] + '" alt="' + esc(p.name) + '" loading="lazy" width="400" height="420"><span class="tag">' + esc(p.tag) + "</span></div>" +
      '<div class="pb"><small>' + (p.cat === "couches" ? "Couches bébé" : "Serviettes hygiéniques") + "</small><h3>" + esc(p.name) + "</h3><p>" + esc(p.desc) + "</p>" +
      '<div class="meta"><span class="chip">' + esc(p.size) + '</span><span class="chip">' + esc(p.count) + "</span></div>" +
      '<a class="btn dark" href="ou-acheter.html">Où l\'acheter</a></div></article>';
  };
  var pg = document.querySelectorAll("[data-products]");
  Array.prototype.forEach.call(pg, function (el) {
    var cat = el.getAttribute("data-products");
    el.innerHTML = C.products.filter(function (p) { return !cat || cat === "all" || p.cat === cat; }).map(window.SX.productCard).join("");
  });

  window.SX.toast = function (m) {
    var t = document.getElementById("toast"); if (!t) return;
    t.textContent = m; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 2800);
  };

  var sr = document.getElementById("socRow");
  if (sr) sr.innerHTML = SOC.map(function (x) { return '<a href="' + C.social[x.k] + '" target="_blank" rel="noopener noreferrer" aria-label="' + x.label + '">' + brand(x.k) + "<span>" + x.k.charAt(0).toUpperCase() + x.k.slice(1) + "</span></a>"; }).join("");
  var wi = document.getElementById("waIco"); if (wi) wi.innerHTML = brand("whatsapp");

  /* icônes déclarées dans le HTML : <i data-i="factory"></i> */
  Array.prototype.forEach.call(document.querySelectorAll("i[data-i]"), function (el) {
    el.outerHTML = icon(el.getAttribute("data-i"), el.getAttribute("data-c") || "");
  });

  /* ---------- Apparition au scroll ---------- */
  function reveal() {
    var els = document.querySelectorAll(".rv:not(.in)");
    if (reduce || !("IntersectionObserver" in window)) { Array.prototype.forEach.call(els, function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    Array.prototype.forEach.call(els, function (e) { io.observe(e); });
  }
  window.SX.reveal = reveal;
  reveal();

  /* ---------- Formulaires : envoi via WhatsApp / e-mail (aucun serveur requis) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("form[data-mail]"), function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(f), body = [];
      d.forEach(function (v, k) { body.push(k + " : " + v); });
      var subject = f.getAttribute("data-subject") || "Message depuis le site Sanitex";
      window.location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body.join("\n"));
      SX.toast("Votre application e-mail s'ouvre pour envoyer le message.");
    });
  });
})();
