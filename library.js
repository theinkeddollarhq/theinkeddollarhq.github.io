/* The Inked Dollar — Automated Episodes Carousel, Calculators Index, Tabbed Quick Library (Shorts / Carousels / Infographics) & Accessible Lightbox Reader */
(function () {
  "use strict";

  var SVG_PLAY = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>';
  var SVG_ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
  var SVG_CALC = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8" y2="11.01"/><line x1="12" y1="11" x2="12" y2="11.01"/><line x1="16" y1="11" x2="16" y2="11.01"/><line x1="8" y1="15" x2="8" y2="15.01"/><line x1="12" y1="15" x2="12" y2="15.01"/><line x1="16" y1="15" x2="16" y2="15.01"/><line x1="8" y1="19" x2="12" y2="19"/></svg>';
  var SVG_SLIDES = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>';
  var SVG_ZOOM = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>';
  var SVG_CAL = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isLive(isoStr) {
    if (!isoStr) return true;
    var dt = new Date(isoStr);
    if (isNaN(dt.getTime())) return true;
    return Date.now() >= dt.getTime();
  }

  function fmtPremiere(isoStr) {
    if (!isoStr) return "";
    var dt = new Date(isoStr);
    if (isNaN(dt.getTime())) return "";
    return dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  function bindRailControls(railEl, prevBtn, nextBtn) {
    if (!railEl || !prevBtn || !nextBtn) return;
    function updateButtons() {
      var maxScroll = Math.max(0, railEl.scrollWidth - railEl.clientWidth - 4);
      prevBtn.disabled = railEl.scrollLeft <= 4;
      nextBtn.disabled = railEl.scrollLeft >= maxScroll;
    }
    function step(dir) {
      var card = railEl.firstElementChild;
      var delta = card ? (card.getBoundingClientRect().width + 22) * 1.15 : railEl.clientWidth * 0.8;
      var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      railEl.scrollBy({ left: dir * delta, behavior: reduced ? "auto" : "smooth" });
    }
    prevBtn.addEventListener("click", function () { step(-1); });
    nextBtn.addEventListener("click", function () { step(1); });
    railEl.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons, { passive: true });
    setTimeout(updateButtons, 60);
    return updateButtons;
  }

  /* Accessible Lightbox Modal (7-Slide Carousel Reader & Full-Width Infographic Viewer) */
  var lb = {
    el: null,
    img: null,
    title: null,
    meta: null,
    caption: null,
    prev: null,
    next: null,
    dots: null,
    slides: [],
    idx: 0,
    lastFocus: null,
  };

  function initLightbox() {
    lb.el = document.getElementById("ink-lightbox");
    if (!lb.el) return;
    lb.img = document.getElementById("lb-img");
    lb.title = document.getElementById("lb-title");
    lb.meta = document.getElementById("lb-meta");
    lb.caption = document.getElementById("lb-caption");
    lb.prev = document.getElementById("lb-prev");
    lb.next = document.getElementById("lb-next");
    lb.dots = document.getElementById("lb-dots");
    var closeBtn = document.getElementById("lb-close");

    function close() {
      lb.el.hidden = true;
      document.body.style.overflow = "";
      if (lb.lastFocus && typeof lb.lastFocus.focus === "function") lb.lastFocus.focus();
    }

    function showSlide(nextIdx) {
      if (!lb.slides.length) return;
      lb.idx = Math.max(0, Math.min(lb.slides.length - 1, nextIdx));
      lb.img.src = lb.slides[lb.idx];
      lb.img.alt = lb.title.textContent + (lb.slides.length > 1 ? " — Slide " + (lb.idx + 1) + " of " + lb.slides.length : "");
      var multi = lb.slides.length > 1;
      lb.prev.hidden = !multi;
      lb.next.hidden = !multi;
      lb.prev.disabled = lb.idx === 0;
      lb.next.disabled = lb.idx === lb.slides.length - 1;
      lb.meta.textContent = multi ? "Slide " + (lb.idx + 1) + " of " + lb.slides.length : "1-Page Cheat Sheet";
      if (lb.dots) {
        lb.dots.hidden = !multi;
        lb.dots.innerHTML = multi
          ? lb.slides
              .map(function (_, i) {
                return '<button type="button" class="lb-dot' + (i === lb.idx ? " is-active" : "") + '" data-i="' + i + '" aria-label="Go to slide ' + (i + 1) + '"></button>';
              })
              .join("")
          : "";
      }
    }

    if (closeBtn) closeBtn.addEventListener("click", close);
    lb.el.addEventListener("click", function (ev) {
      if (ev.target === lb.el) close();
    });
    if (lb.prev) lb.prev.addEventListener("click", function () { showSlide(lb.idx - 1); });
    if (lb.next) lb.next.addEventListener("click", function () { showSlide(lb.idx + 1); });
    if (lb.dots) {
      lb.dots.addEventListener("click", function (ev) {
        var btn = ev.target.closest("button[data-i]");
        if (btn) showSlide(parseInt(btn.getAttribute("data-i"), 10));
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (!lb.el || lb.el.hidden) return;
      if (ev.key === "Escape") close();
      else if (ev.key === "ArrowLeft" && lb.slides.length > 1) showSlide(lb.idx - 1);
      else if (ev.key === "ArrowRight" && lb.slides.length > 1) showSlide(lb.idx + 1);
    });

    lb.open = function (opts) {
      lb.lastFocus = document.activeElement;
      lb.slides = opts.slides || [];
      lb.title.textContent = opts.title || "";
      lb.caption.textContent = opts.caption || "";
      lb.caption.hidden = !opts.caption;
      showSlide(0);
      lb.el.hidden = false;
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    };
  }

  function renderEpisodes(episodes) {
    var rail = document.getElementById("episodes-rail");
    if (!rail || !episodes || !episodes.length) return;

    // Show live episodes first (newest live first), followed by upcoming scheduled premieres in order
    var live = episodes.filter(function (e) { return isLive(e.publish_at); }).reverse();
    var upcoming = episodes.filter(function (e) { return !isLive(e.publish_at); });
    var ordered = live.concat(upcoming);

    // Also update NOW SHOWING billbar with the newest live episode
    if (live.length) {
      var newest = live[0];
      var billLink = document.getElementById("billbar-link");
      if (billLink && newest.youtube_url) {
        billLink.href = newest.youtube_url;
        billLink.innerHTML = esc(newest.title) + ' <span aria-hidden="true">&#9654;</span>';
      }
    }

    rail.innerHTML = ordered
      .map(function (ep) {
        var epLive = isLive(ep.publish_at);
        var dateLabel = fmtPremiere(ep.publish_at);
        var statusBadge = epLive
          ? '<span class="rail-badge rail-badge-dark">' + esc(ep.duration) + "</span>"
          : '<span class="rail-badge rail-badge-gold">' + SVG_CAL + " Premieres " + esc(dateLabel) + "</span>";
        var watchBtn = epLive && ep.youtube_url
          ? '<a class="btn btn-cream rail-btn" href="' + esc(ep.youtube_url) + '" target="_blank" rel="noopener">' + SVG_PLAY + " Watch</a>"
          : '<a class="btn btn-cream rail-btn" href="' + esc(ep.calc_url) + '">Open Calculator</a>';
        var coverWrapStart = epLive && ep.youtube_url
          ? '<a class="ep-media" href="' + esc(ep.youtube_url) + '" target="_blank" rel="noopener" aria-label="Watch ' + esc(ep.title) + ' on YouTube">'
          : '<a class="ep-media" href="' + esc(ep.guide_url) + '" aria-label="Read ' + esc(ep.title) + ' guide">';

        return (
          '<article class="ep-card">' +
            coverWrapStart +
              '<img src="' + esc(ep.cover) + '" alt="' + esc(ep.title) + '" loading="lazy" width="880" height="495" />' +
              statusBadge +
              (epLive ? '<span class="ep-play-orb" aria-hidden="true">' + SVG_PLAY + "</span>" : "") +
            "</a>" +
            '<div class="ep-body">' +
              '<span class="ep-meta">' + esc(ep.number) + " &middot; " + esc(ep.category) + "</span>" +
              "<h3>" + esc(ep.title) + "</h3>" +
              "<p>" + esc(ep.summary) + "</p>" +
              '<div class="ep-actions">' +
                '<a class="btn btn-primary rail-btn" href="' + esc(ep.guide_url) + '">Guide &amp; Math ' + SVG_ARROW + "</a>" +
                watchBtn +
              "</div>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");

    bindRailControls(rail, document.getElementById("ep-prev"), document.getElementById("ep-next"));
  }

  function renderCalculators(calcs) {
    var list = document.getElementById("calculators-list");
    if (!list || !calcs || !calcs.length) return;
    list.innerHTML = calcs
      .map(function (c) {
        return (
          '<a class="calc-item" href="' + esc(c.url) + '">' +
            '<span class="calc-item-icon" aria-hidden="true">' + SVG_CALC + "</span>" +
            '<span class="calc-item-copy">' +
              '<span class="calc-item-tag">' + esc(c.tag) + "</span>" +
              '<strong class="calc-item-name">' + esc(c.name) + "</strong>" +
              '<span class="calc-item-desc">' + esc(c.desc) + "</span>" +
            "</span>" +
            '<span class="calc-item-go" aria-hidden="true">' + SVG_ARROW + "</span>" +
          "</a>"
        );
      })
      .join("");
  }

  function renderLibrary(data) {
    var rail = document.getElementById("library-rail");
    var tabsWrap = document.getElementById("library-tabs");
    var prevBtn = document.getElementById("lib-prev");
    var nextBtn = document.getElementById("lib-next");
    if (!rail || !tabsWrap) return;

    var counts = {
      shorts: (data.shorts || []).length,
      carousels: (data.carousels || []).length,
      infographics: (data.infographics || []).length,
    };

    var countShorts = document.getElementById("tab-count-shorts");
    var countCarousels = document.getElementById("tab-count-carousels");
    var countInfographics = document.getElementById("tab-count-infographics");
    if (countShorts) countShorts.textContent = counts.shorts;
    if (countCarousels) countCarousels.textContent = counts.carousels;
    if (countInfographics) countInfographics.textContent = counts.infographics;

    var refreshArrows = bindRailControls(rail, prevBtn, nextBtn);

    function drawTab(tabName) {
      rail.scrollLeft = 0;
      rail.setAttribute("data-mode", tabName);

      if (tabName === "shorts") {
        var liveS = (data.shorts || []).filter(function (s) { return isLive(s.publish_at); });
        var upS = (data.shorts || []).filter(function (s) { return !isLive(s.publish_at); }).reverse();
        var items = liveS.concat(upS);
        rail.innerHTML = items
          .map(function (s) {
            var sLive = isLive(s.publish_at);
            var href = sLive && s.youtube_url ? s.youtube_url : "https://www.youtube.com/@TheInkedDollarHQ/shorts";
            var badge = sLive
              ? '<span class="rail-badge rail-badge-dark">' + esc(s.duration) + "</span>"
              : '<span class="rail-badge rail-badge-gold">' + SVG_CAL + " " + esc(fmtPremiere(s.publish_at)) + "</span>";
            return (
              '<article class="short-card">' +
                '<a class="short-media" href="' + esc(href) + '" target="_blank" rel="noopener" aria-label="' + esc(s.title) + '">' +
                  '<img src="' + esc(s.thumb) + '" alt="' + esc(s.title) + '" loading="lazy" width="380" height="675" />' +
                  badge +
                  '<span class="short-play-pill" aria-hidden="true">' + SVG_PLAY + (sLive ? " Watch Short" : " On YouTube") + "</span>" +
                "</a>" +
                '<div class="short-body">' +
                  "<h3>" + esc(s.title) + "</h3>" +
                  '<div class="short-links">' +
                    '<a href="' + esc(href) + '" target="_blank" rel="noopener">YouTube</a>' +
                    (sLive && s.tiktok_url ? '<span aria-hidden="true">&middot;</span><a href="' + esc(s.tiktok_url) + '" target="_blank" rel="noopener">TikTok</a>' : "") +
                  "</div>" +
                "</div>" +
              "</article>"
            );
          })
          .join("");
      } else if (tabName === "carousels") {
        var cItems = data.carousels || [];
        rail.innerHTML = cItems
          .map(function (c, i) {
            return (
              '<article class="visual-card">' +
                '<button type="button" class="visual-trigger" data-kind="carousel" data-idx="' + i + '" aria-label="Read ' + esc(c.title) + ' (' + c.slide_count + ' slides)">' +
                  '<span class="visual-media">' +
                    '<img src="' + esc(c.cover) + '" alt="' + esc(c.title) + '" loading="lazy" width="760" height="950" />' +
                    '<span class="rail-badge rail-badge-gold">' + SVG_SLIDES + " " + c.slide_count + " Slides</span>" +
                  "</span>" +
                  '<span class="visual-body">' +
                    "<strong>" + esc(c.title) + "</strong>" +
                    '<span class="visual-sub">' + esc(c.summary) + "</span>" +
                    '<span class="visual-cta">Read all ' + c.slide_count + " slides " + SVG_ARROW + "</span>" +
                  "</span>" +
                "</button>" +
              "</article>"
            );
          })
          .join("");
      } else if (tabName === "infographics") {
        var iItems = data.infographics || [];
        rail.innerHTML = iItems
          .map(function (inf, i) {
            return (
              '<article class="visual-card">' +
                '<button type="button" class="visual-trigger" data-kind="infographic" data-idx="' + i + '" aria-label="Inspect ' + esc(inf.title) + ' infographic">' +
                  '<span class="visual-media">' +
                    '<img src="' + esc(inf.image) + '" alt="' + esc(inf.title) + '" loading="lazy" width="820" height="1025" />' +
                    '<span class="rail-badge rail-badge-ink">' + SVG_ZOOM + " Cheat Sheet</span>" +
                  "</span>" +
                  '<span class="visual-body">' +
                    "<strong>" + esc(inf.title) + "</strong>" +
                    '<span class="visual-sub">' + esc(inf.summary) + "</span>" +
                    '<span class="visual-cta">Open full sheet ' + SVG_ARROW + "</span>" +
                  "</span>" +
                "</button>" +
              "</article>"
            );
          })
          .join("");
      }

      if (refreshArrows) setTimeout(refreshArrows, 80);
    }

    tabsWrap.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button[data-tab]");
      if (!btn) return;
      var target = btn.getAttribute("data-tab");
      tabsWrap.querySelectorAll("button[data-tab]").forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      drawTab(target);
    });

    rail.addEventListener("click", function (ev) {
      var trigger = ev.target.closest("button.visual-trigger");
      if (!trigger || !lb.open) return;
      var kind = trigger.getAttribute("data-kind");
      var idx = parseInt(trigger.getAttribute("data-idx"), 10);
      if (kind === "carousel" && data.carousels[idx]) {
        var c = data.carousels[idx];
        lb.open({ title: c.title, slides: c.slides, caption: c.summary });
      } else if (kind === "infographic" && data.infographics[idx]) {
        var inf = data.infographics[idx];
        lb.open({ title: inf.title, slides: [inf.image], caption: inf.caption || inf.summary });
      }
    });

    drawTab("shorts");
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLightbox();
    fetch("content.json")
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (data) {
        renderEpisodes(data.episodes || []);
        renderCalculators(data.calculators || []);
        renderLibrary(data);
      })
      .catch(function (err) {
        var rail = document.getElementById("episodes-rail");
        if (rail) {
          rail.innerHTML = '<p class="rail-fallback">Could not load the content library right now. Explore our <a href="articles/72-month-car-loan-trap.html">episode guides</a> directly.</p>';
        }
        if (window.console) console.error("Library load failed:", err);
      });
  });
})();
