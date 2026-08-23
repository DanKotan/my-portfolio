/* ---------------------------------------------------------------------
   interactions.js — shared behaviour for every page of the site.

   1) EN / RU / UA language switcher — swaps every [data-i18n] element's
      innerHTML from the assets/i18n.js dictionary (must be loaded first)
      and persists the choice to localStorage across page navigation.
   2) Draggable hero element (.framer-1198dcn) — the donor page (a
      SingleFile snapshot of a Framer site) ships with NO javascript at
      all, so the drag interaction implied by its cursor:grab /
      draggable=false / touch-action:none styling was never wired up.
      This restores it with pointer events + a spring-back release.
   3) Mobile nav — burger toggle.
   4) Showreel modal (index.html only).
   5) Lightweight reveal-on-scroll for case-study / about content
      (".reveal" elements fade/slide in once, via IntersectionObserver).
--------------------------------------------------------------------- */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- 1) i18n language switcher ----
  (function () {
    var STORAGE_KEY = "site-lang";
    var SUPPORTED = ["en", "ru", "ua"];
    // Pages whose *baked* content is Russian (the two case studies) default
    // to "ru" so a first-time visitor with no stored preference sees no
    // content swap on load; every other page's chrome is baked in English.
    var PAGE_DEFAULT_LANG = { work: "ru" };
    var HTML_LANG = { en: "en", ru: "ru", ua: "uk" };
    var dict = window.SITE_I18N || {};

    // Routed pages (served from /en/, /ru/, /ua/) stamp window.__PAGE_LANG__
    // at build time — the URL is the source of truth for these, so a
    // shared /ru/case-bookmaker.html link always renders in Russian
    // regardless of any language a visitor previously chose elsewhere.
    var pageLang = SUPPORTED.indexOf(window.__PAGE_LANG__) !== -1 ? window.__PAGE_LANG__ : null;

    function defaultLangForPage() {
      var root = document.querySelector("[data-page]");
      var key = root ? root.getAttribute("data-page") : null;
      return (key && PAGE_DEFAULT_LANG[key]) || "en";
    }

    function getStoredLang() {
      try {
        var v = window.localStorage.getItem(STORAGE_KEY);
        return SUPPORTED.indexOf(v) !== -1 ? v : null;
      } catch (e) {
        return null;
      }
    }

    function setStoredLang(lang) {
      try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    }

    function applyLang(lang) {
      if (SUPPORTED.indexOf(lang) === -1) lang = "en";
      var table = dict[lang] || {};
      var fallback = dict[defaultLangForPage()] || {};
      document.documentElement.lang = HTML_LANG[lang] || "en";

      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        var value = table[key];
        if (value === undefined) value = fallback[key];
        if (value !== undefined) el.innerHTML = value;
      });

      document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
        var active = btn.getAttribute("data-lang-btn") === lang;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      setStoredLang(lang);
    }

    // On a routed page, switching language navigates to the sibling URL
    // under the new language folder so the address bar always reflects
    // what's on screen (e.g. .../en/case-rg.html -> .../ua/case-rg.html).
    // This finds whichever path segment is "en"/"ru"/"ua" and swaps just
    // that segment, leaving everything before and after untouched — so it
    // works both for a root-absolute deployed URL ("/en/about.html") and
    // for a page opened directly from disk (file:///.../en/about.html),
    // where a leading "/" would otherwise point at the filesystem root
    // instead of the site folder. Non-routed pages (local/legacy copies
    // with no language folder) fall back to swapping content in place.
    function targetUrlForLang(lang) {
      var path = window.location.pathname;
      var parts = path.split("/");
      var idx = -1;
      for (var i = parts.length - 1; i >= 0; i--) {
        if (SUPPORTED.indexOf(parts[i]) !== -1) { idx = i; break; }
      }
      if (idx === -1) return null;
      parts[idx] = lang;
      return parts.join("/") + window.location.search + window.location.hash;
    }

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang-btn");
        var url = pageLang ? targetUrlForLang(lang) : null;
        if (url) {
          setStoredLang(lang);
          window.location.href = url;
          return;
        }
        applyLang(lang);
      });
    });

    applyLang(pageLang || getStoredLang() || defaultLangForPage());
  })();

  // ---- 2) draggable hero ----
  document.querySelectorAll(".framer-1198dcn").forEach(function (el) {
    var dragging = false;
    var startX = 0, startY = 0;
    var curX = 0, curY = 0;
    var raf = null;

    el.style.touchAction = "none";

    function apply(x, y, rotate) {
      el.style.transform = "translate(" + x + "px," + y + "px) rotate(" + rotate + "deg)";
    }

    function onPointerDown(e) {
      if (e.button !== undefined && e.button !== 0) return;
      dragging = true;
      el.setPointerCapture && el.setPointerCapture(e.pointerId);
      startX = e.clientX - curX;
      startY = e.clientY - curY;
      el.style.cursor = "grabbing";
      el.style.transition = "none";
      el.classList.add("is-dragging");
    }

    function onPointerMove(e) {
      if (!dragging) return;
      curX = e.clientX - startX;
      curY = e.clientY - startY;
      var rotate = reducedMotion ? 0 : Math.max(-8, Math.min(8, curX * 0.04));
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { apply(curX, curY, rotate); });
    }

    function onPointerUp() {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = "grab";
      el.classList.remove("is-dragging");
      el.style.transition = reducedMotion ? "none" : "transform 0.6s cubic-bezier(0.16, 1.4, 0.3, 1)";
      curX = 0; curY = 0;
      apply(0, 0, 0);
    }

    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    el.addEventListener("keydown", function (e) {
      var step = 12, dx = 0, dy = 0;
      if (e.key === "ArrowLeft") dx = -step;
      else if (e.key === "ArrowRight") dx = step;
      else if (e.key === "ArrowUp") dy = -step;
      else if (e.key === "ArrowDown") dy = step;
      else return;
      e.preventDefault();
      curX += dx; curY += dy;
      el.style.transition = reducedMotion ? "none" : "transform 0.25s ease-out";
      apply(curX, curY, 0);
    });
  });

  // ---- 3) mobile nav — burger toggle ----
  document.querySelectorAll(".mobile-nav-toggle").forEach(function (btn) {
    var panel = btn.nextElementSibling;
    if (!panel || !panel.classList.contains("mobile-nav-panel")) return;

    function closeMenu() {
      btn.setAttribute("aria-expanded", "false");
      panel.classList.remove("is-open");
    }
    function openMenu() {
      btn.setAttribute("aria-expanded", "true");
      panel.classList.add("is-open");
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (panel.classList.contains("is-open")) closeMenu();
      else openMenu();
    });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        btn.click();
      } else if (e.key === "Escape") {
        closeMenu();
      }
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    document.addEventListener("click", function (e) {
      if (!btn.contains(e.target) && !panel.contains(e.target)) closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 809.98) closeMenu();
    });
  });

  // ---- 4) showreel modal (index.html only) ----
  (function () {
    var card = document.getElementById("showreelCard");
    var modal = document.getElementById("showreelModal");
    if (!card || !modal) return;
    var mount = document.getElementById("showreelVideoMount");
    var EMBED_HTML =
      '<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;">' +
      '<iframe src="https://www.youtube-nocookie.com/embed/I1UIepCVCkU?si=S2rTlzDqgUapoJUN" title="YouTube video player" ' +
      'style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
      'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>';

    function openShowreel() {
      mount.innerHTML = EMBED_HTML;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function closeShowreel() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      mount.innerHTML = "";
      document.body.style.overflow = "";
    }
    card.addEventListener("click", openShowreel);
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openShowreel();
      }
    });
    modal.querySelectorAll("[data-showreel-close]").forEach(function (el) {
      el.addEventListener("click", closeShowreel);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeShowreel();
    });
  })();

  // ---- 5b) screenshot lightbox (mobile only) ----
  // Tap a .shot img (outside .gif-grid, whose tiles are decorative mascot
  // GIFs, not screenshots) to view it enlarged: landscape screenshots open
  // full width, portrait/mobile screenshots open full screen. Desktop
  // viewports are unaffected — gated by width at click time so a resize/
  // rotation is always respected.
  (function () {
    var MOBILE_BP = 809.98;
    var shotImgs = Array.prototype.filter.call(
      document.querySelectorAll(".shot img"),
      function (img) { return !img.closest(".gif-grid"); }
    );
    if (!shotImgs.length) return;

    var overlay = document.createElement("div");
    overlay.className = "shot-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML =
      '<div class="shot-lightbox-backdrop" data-lightbox-close></div>' +
      '<button class="shot-lightbox-close" type="button" aria-label="Close" data-lightbox-close>&times;</button>' +
      '<img class="shot-lightbox-img" alt="">';
    document.body.appendChild(overlay);
    var imgEl = overlay.querySelector(".shot-lightbox-img");

    function isMobile() {
      return window.innerWidth <= MOBILE_BP;
    }

    function openLightbox(src, alt, isWide) {
      imgEl.src = src;
      imgEl.alt = alt || "";
      overlay.classList.toggle("is-wide", isWide);
      overlay.classList.toggle("is-tall", !isWide);
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      imgEl.src = "";
    }

    shotImgs.forEach(function (img) {
      img.addEventListener("click", function () {
        if (!isMobile()) return;
        var w = img.naturalWidth || img.width;
        var h = img.naturalHeight || img.height;
        openLightbox(img.currentSrc || img.src, img.alt, w >= h);
      });
    });

    overlay.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) closeLightbox();
    });
  })();

  // ---- 5) reveal-on-scroll ----
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
      );
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }
})();
