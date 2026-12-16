/* Falcon1 Real Estate Services — site scripts (no dependencies) */
(function () {
  "use strict";

  // ===== EDIT YOUR CONTACT DETAILS HERE =====
  var CONTACT_EMAIL = "info@falcon1realestate.com";

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Reveal on scroll
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  // Forms -> open the visitor's email app with a pre-filled message
  // (swap for Formspree / Netlify Forms / your backend when you have one)
  function wireForm(form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var subject = d.get("subject") || ("Inquiry: " + (d.get("listing") || d.get("interest") || "Property"));
      var lines = [];
      d.forEach(function (v, k) { if (k !== "subject" && v) lines.push(k.charAt(0).toUpperCase() + k.slice(1) + ": " + v); });
      window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      var note = form.querySelector(".form-status");
      if (note) note.textContent = "Opening your email app… If nothing happens, email us at " + CONTACT_EMAIL + ".";
    });
  }
  document.querySelectorAll("form[data-inquiry]").forEach(wireForm);

  // Quick search on home page -> listings page with filters
  var qs = document.getElementById("quick-search");
  if (qs) {
    qs.addEventListener("submit", function (e) {
      e.preventDefault();
      var p = new URLSearchParams();
      ["deal", "type", "area"].forEach(function (k) { var v = qs.elements[k].value; if (v) p.set(k, v); });
      window.location.href = "listings.html" + (p.toString() ? "?" + p.toString() : "") + "#results";
    });
  }

  // ===== Listings page filtering =====
  var grid = document.getElementById("listing-grid");
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
  var tabs = document.querySelectorAll(".tab");
  var search = document.getElementById("f-search");
  var typeSel = document.getElementById("f-type");
  var areaSel = document.getElementById("f-area");
  var sortSel = document.getElementById("f-sort");
  var count = document.getElementById("result-count");
  var empty = document.getElementById("empty");
  var deal = "all";

  function apply() {
    var q = (search.value || "").trim().toLowerCase();
    var t = typeSel.value, a = areaSel.value, shown = 0;
    cards.forEach(function (c) {
      var ok = (deal === "all" || c.dataset.deal === deal) &&
        (!t || c.dataset.type === t) &&
        (!a || c.dataset.area === a) &&
        (!q || c.textContent.toLowerCase().indexOf(q) > -1);
      c.hidden = !ok; if (ok) shown++;
    });
    var s = sortSel.value;
    if (s) {
      var sorted = cards.slice().sort(function (x, y) {
        var px = +x.dataset.price, py = +y.dataset.price;
        return s === "low" ? px - py : py - px;
      });
      sorted.forEach(function (c) { grid.appendChild(c); });
    }
    count.textContent = shown + (shown === 1 ? " property" : " properties") + " found";
    empty.style.display = shown ? "none" : "block";
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      tab.setAttribute("aria-pressed", "true");
      deal = tab.dataset.deal; apply();
    });
  });
  [search, typeSel, areaSel, sortSel].forEach(function (el) { el.addEventListener("input", apply); });

  // Pre-apply filters from URL (?deal=rent&type=condo&area=uptown)
  var params = new URLSearchParams(location.search);
  if (params.get("type")) typeSel.value = params.get("type");
  if (params.get("area")) areaSel.value = params.get("area");
  if (params.get("deal")) {
    var tb = document.querySelector('.tab[data-deal="' + params.get("deal") + '"]');
    if (tb) tb.click();
  }
  apply();

  // Inquiry modal
  var dlg = document.getElementById("inquiry");
  if (dlg && dlg.showModal) {
    grid.addEventListener("click", function (e) {
      var b = e.target.closest("[data-inquire]");
      if (!b) return;
      e.preventDefault();
      var card = b.closest(".card");
      var title = card.querySelector("h3").textContent;
      dlg.querySelector("#inq-title").textContent = title;
      dlg.querySelector('input[name="listing"]').value = title + " (" + card.id + ")";
      dlg.showModal();
    });
    dlg.querySelector(".modal-close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }
})();
