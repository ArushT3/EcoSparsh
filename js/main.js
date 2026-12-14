(function () {
  var root = document.documentElement;
  var desktop = window.matchMedia("(min-width: 1280px)");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Menu ---------- */
  var menuButton = document.querySelector(".menu-button");
  var nav = document.getElementById("site-nav");
  var drops = [].slice.call(document.querySelectorAll(".has-dropdown")).map(function (el) {
    return { el: el, button: el.querySelector("button"), timer: 0, byHover: false };
  });

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.querySelector(".menu-label").textContent = open ? "Close" : "Menu";
  }
  function isOpen(drop) { return drop.el.classList.contains("is-open"); }
  function setDrop(drop, open) {
    clearTimeout(drop.timer);
    if (!open) drop.byHover = false;
    drop.el.classList.toggle("is-open", open);
    drop.button.setAttribute("aria-expanded", String(open));
    // Only one dropdown is open at a time.
    if (open) drops.forEach(function (other) { if (other !== drop) setDrop(other, false); });
  }

  menuButton.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });

  drops.forEach(function (drop) {
    // A mouse opens a dropdown on hover; touch and keyboard open it with a click.
    drop.el.addEventListener("pointerenter", function (e) {
      if (e.pointerType !== "mouse" || !desktop.matches) return;
      clearTimeout(drop.timer);
      if (!isOpen(drop)) { setDrop(drop, true); drop.byHover = true; }
    });
    drop.el.addEventListener("pointerleave", function (e) {
      if (e.pointerType !== "mouse" || !desktop.matches) return;
      drop.timer = setTimeout(function () { setDrop(drop, false); }, 250);
    });
    drop.button.addEventListener("click", function () {
      // The first click after a hover should not shut the menu the person just saw open.
      if (drop.byHover) { drop.byHover = false; setDrop(drop, true); return; }
      setDrop(drop, !isOpen(drop));
    });
    drop.el.addEventListener("focusout", function (e) {
      if (desktop.matches && e.relatedTarget && !drop.el.contains(e.relatedTarget)) setDrop(drop, false);
    });
    document.addEventListener("click", function (e) {
      if (desktop.matches && !drop.el.contains(e.target)) setDrop(drop, false);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = drops.filter(isOpen)[0];
    if (open) { setDrop(open, false); open.button.focus(); }
    else if (nav.classList.contains("is-open")) { setMenu(false); menuButton.focus(); }
  });

  /* ---------- Page change: three strands sweep across, then off the next page ---------- */
  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest("a[href]");
    if (!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.target || link.hasAttribute("download") || link.origin !== location.origin || !/^(https?|file):$/.test(link.protocol)) return;
    if (link.pathname === location.pathname && link.hash) return;
    if (calm.matches || root.classList.contains("is-leaving")) return;
    e.preventDefault();
    try { sessionStorage.setItem("wipe", "1"); } catch (err) {}
    root.classList.remove("is-arriving");
    root.classList.add("is-leaving");
    setTimeout(function () { location.href = link.href; }, 440);
    setTimeout(function () { root.classList.remove("is-leaving"); }, 5000); // if the next page never loads
  });
  // Returning with the Back button can restore the page mid-sweep.
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) { root.classList.remove("is-leaving", "is-arriving"); drops.forEach(function (d) { setDrop(d, false); }); setMenu(false); }
  });

  /* ---------- Header lifts off the page once you scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveals and counting numbers ---------- */
  if (!calm.matches && "IntersectionObserver" in window) {
    var pieces = "h2, h3, .lede, .rows > *, .photo, .bio, .entry, .people, .org-node, .org-stem, .org-group, .bead-list, " +
      ".compiling, dl > div, ul > li, table, article, figure, p, .grid > div, .grid > a, img";
    var waiting = [];
    document.querySelectorAll("main > section:not(:first-child)").forEach(function (section) {
      section.querySelectorAll(pieces).forEach(function (el) {
        // Photos and text inside an article reveal separately, so skip the article itself when it has a photo.
        if (el.matches("article") && el.querySelector(".photo")) return;
        if (el.matches(".grid > div, figure") && el.querySelector("h2, .rows, .people, dl")) return;
        if (el.parentElement.closest(".reveal")) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return; // already on screen: leave it alone
        el.classList.add("reveal");
        waiting.push(el);
      });
    });

    var show = function (el, wait) {
      if (el.classList.contains("shown")) return;
      el.style.setProperty("--wait", wait + "ms");
      el.classList.add("shown");
      revealer.unobserve(el);
      setTimeout(function () { el.classList.remove("reveal", "shown"); el.style.removeProperty("--wait"); }, wait + 1100);
    };
    var revealer = new IntersectionObserver(function (entries) {
      entries.filter(function (e) { return e.isIntersecting; }).forEach(function (e, i) { show(e.target, Math.min(i * 60, 240)); });
    }, { rootMargin: "0px 0px -8% 0px" });
    waiting.forEach(function (el) { revealer.observe(el); });

    // Never leave anything hidden from someone using the keyboard, or on paper.
    document.addEventListener("focusin", function (e) {
      var hidden = e.target.closest && e.target.closest(".reveal");
      if (hidden) show(hidden, 0);
    });
    window.addEventListener("beforeprint", function () { waiting.forEach(function (el) { el.classList.remove("reveal"); }); });

    // Numbers count up once. The real figure is in the page, so it is right without this script.
    var counter = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        counter.unobserve(entry.target);
        var el = entry.target, text = el.textContent, match = text.match(/[\d.,]+/);
        var goal = parseFloat(match[0].replace(/,/g, "")), places = (match[0].split(".")[1] || "").length, start;
        requestAnimationFrame(function step(now) {
          start = start || now;
          var t = Math.min((now - start) / 1300, 1);
          if (t === 1) { el.textContent = text; return; }
          var value = goal * (1 - Math.pow(1 - t, 3));
          el.textContent = text.replace(match[0], value.toLocaleString("en-IN", { minimumFractionDigits: places, maximumFractionDigits: places }));
          requestAnimationFrame(step);
        });
      });
    }, { threshold: 0.6 });
    document.querySelectorAll("[data-count]").forEach(function (el) { counter.observe(el); });
  }

  /* ---------- Charts fill when first seen ---------- */
  var charts = document.querySelectorAll(".people, .meter");
  if (!("IntersectionObserver" in window)) {
    charts.forEach(function (c) { c.classList.add("seen"); });
  } else {
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("seen"); watcher.unobserve(entry.target); }
      });
    }, { threshold: 0.35 });
    charts.forEach(function (c) { watcher.observe(c); });
  }
})();
