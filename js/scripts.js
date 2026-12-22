/* Thème clair / sombre — respecte la préférence système, mémorise le choix. */
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var initial = saved || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", initial);
  root.setAttribute("data-bs-theme", initial);

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    function render() {
      var dark = root.getAttribute("data-theme") === "dark";
      btn.textContent = dark ? "☀" : "☾";
      btn.setAttribute("aria-label", dark ? "Activer le thème clair" : "Activer le thème sombre");
    }
    render();
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      // Transition douce entre les thèmes (classe retirée juste après).
      root.classList.add("theme-anim");
      window.setTimeout(function () { root.classList.remove("theme-anim"); }, 500);
      root.setAttribute("data-theme", next);
      root.setAttribute("data-bs-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      render();
    });
  });
})();

/* Halo lumineux qui suit le curseur (desktop uniquement). */
(function () {
  if (!window.matchMedia("(hover: hover)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.addEventListener("DOMContentLoaded", function () {
    var halo = document.createElement("div");
    halo.className = "halo";
    halo.setAttribute("aria-hidden", "true");
    document.body.appendChild(halo);
    var x = 0, y = 0, queued = false;
    function paint() {
      halo.style.setProperty("--hx", x + "px");
      halo.style.setProperty("--hy", y + "px");
      queued = false;
    }
    document.addEventListener("mousemove", function (e) {
      x = e.clientX; y = e.clientY;
      halo.classList.add("on");
      if (!queued) { queued = true; requestAnimationFrame(paint); }
    });
    document.addEventListener("mouseleave", function () { halo.classList.remove("on"); });
  });
})();

/* Apparition progressive des sections au defilement. */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");
  document.addEventListener("DOMContentLoaded", function () {
    var items = document.querySelectorAll(".hero, .section");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el, i) {
      el.classList.add("reveal");
      if (el.classList.contains("hero")) el.style.setProperty("--d", ".05s");
      io.observe(el);
    });
  });
})();
