/* TNC Group - small, dependency-free site behaviour
   1. marks html.js so reveal animations only run when script is live
   2. mobile menu sheet
   3. staggered scroll entrances
   4. services index: hovering a row swaps the preview photo (signature move)
   5. coverage rings: the live thing (tap/hover a region ring)
   6. quote form: composes a ready-to-send email (no backend on a static site)
   7. hero photo drift (one moving picture) */

(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 2. mobile menu ---------- */
  var menuBtn = document.querySelector("[data-menu-open]");
  var sheet = document.getElementById("menu-sheet");
  if (menuBtn && sheet) {
    menuBtn.addEventListener("click", function () { sheet.showModal ? sheet.showModal() : sheet.setAttribute("open", ""); });
    sheet.querySelectorAll("[data-menu-close]").forEach(function (el) {
      el.addEventListener("click", function () { sheet.close ? sheet.close() : sheet.removeAttribute("open"); });
    });
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet && sheet.close) sheet.close();
    });
  }

  /* ---------- 3. scroll entrances ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("revealed"); });
  }

  /* ---------- 4. services index preview ---------- */
  var preview = document.querySelector("[data-svc-preview]");
  var index = document.querySelector("[data-svc-index]");
  if (preview && index) {
    var imgs = {};
    preview.querySelectorAll("img[data-key]").forEach(function (img) { imgs[img.getAttribute("data-key")] = img; });
    var tag = preview.querySelector("[data-svc-tag]");
    var rows = index.querySelectorAll("[data-key]");
    var active = null;

    var activate = function (key, label) {
      Object.keys(imgs).forEach(function (k) { imgs[k].classList.toggle("is-on", k === key); });
      if (tag) tag.textContent = label;
      active = key;
    };
    var dim = function (on) {
      index.classList.toggle("is-hover", on);
    };

    rows.forEach(function (row) {
      var key = row.getAttribute("data-key");
      var label = row.getAttribute("data-label") || key;
      row.addEventListener("mouseenter", function () { activate(key, label); dim(true); });
      row.addEventListener("focusin", function () { activate(key, label); dim(true); });
    });
    index.addEventListener("mouseleave", function () { dim(false); });
    index.addEventListener("focusout", function (e) {
      if (!index.contains(e.relatedTarget)) dim(false);
    });

    if (imgs["removal"]) activate("removal", "Tree removal");
  }

  /* ---------- 5. coverage rings ---------- */
  var ringBoard = document.querySelector("[data-rings]");
  if (ringBoard) {
    var info = {
      franklin: { title: "Franklin district", body: "Home base. TNC Group works from the Franklin district, and most days you'll spot the trucks somewhere between the paddocks, orchards and lifestyle blocks." },
      waikato: { title: "North Waikato", body: "North of the river and everywhere around it: rural sections, farms and town properties serviced from our Franklin base." },
      auckland: { title: "Greater Auckland", body: "The whole greater Auckland area, from lifestyle blocks to commercial sites. If you're near the edge of the map, call and we'll confirm." }
    };
    var regionTitle = document.querySelector("[data-region-title]");
    var regionBody = document.querySelector("[data-region-body]");
    var segs = ringBoard.querySelectorAll("[data-region]");
    segs.forEach(function (seg) {
      var show = function () {
        var r = info[seg.getAttribute("data-region")];
        if (!r) return;
        segs.forEach(function (s) { s.setAttribute("aria-pressed", s === seg ? "true" : "false"); });
        if (regionTitle) regionTitle.textContent = r.title;
        if (regionBody) regionBody.textContent = r.body;
      };
      seg.addEventListener("click", show);
      seg.addEventListener("mouseenter", show);
      seg.addEventListener("focusin", show);
      seg.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); }
      });
    });
  }

  /* ---------- 6. quote form -> email ---------- */
  var form = document.querySelector("[data-quote-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = function (name) {
        var el = form.querySelector('[name="' + name + '"]');
        return el ? el.value.trim() : "";
      };
      var service = val("service") || "General enquiry";
      var lines = [
        "Name: " + val("name"),
        "Phone: " + val("phone"),
        "Email: " + val("email"),
        "Location: " + (val("location") || "Not given"),
        "Service: " + service,
        "",
        "What needs doing:",
        val("message") || "(described on the phone)"
      ];
      var subject = "Quote request - " + service + " - " + (val("location") || "TNC Group website");
      var mail = "mailto:info@tncgroup.co.nz?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = mail;
    });
  }

  /* ---------- 7. hero drift (moving picture) ---------- */
  var heroPhoto = document.querySelector("[data-hero-photo]");
  if (heroPhoto && !reduceMotion) {
    var frame = 0, offset = 0, last = null;
    var step = function (t) {
      if (last === null) last = t;
      frame += (t - last) / 16.7;
      last = t;
      if (frame > 1) {
        var y = window.scrollY || 0;
        var target = Math.min(y * 0.06, 70);
        offset += (target - offset) * 0.08;
        heroPhoto.style.transform = "translate(0, " + offset.toFixed(1) + "px) scale(" + (1 + offset / 900).toFixed(4) + ")";
        frame = 0;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
})();
