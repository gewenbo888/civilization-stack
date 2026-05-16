(function () {
  "use strict";

  // -------------------- LANGUAGE TOGGLE --------------------
  const html = document.documentElement;
  const toggle = document.getElementById("lang-toggle");

  function applyLang(lang) {
    html.setAttribute("data-lang", lang);
    html.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");

    document.querySelectorAll("[data-en]").forEach((el) => {
      const en = el.getAttribute("data-en");
      const zh = el.getAttribute("data-zh");
      if (zh == null) return;
      el.textContent = lang === "zh" ? zh : en;
    });

    try { localStorage.setItem("civstack-lang", lang); } catch (_) {}
  }

  function detectLang() {
    try {
      const saved = localStorage.getItem("civstack-lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch (_) {}
    const nav = (navigator.language || "en").toLowerCase();
    return nav.startsWith("zh") ? "zh" : "en";
  }

  const initial = detectLang();
  applyLang(initial);

  toggle.addEventListener("click", () => {
    const next = html.getAttribute("data-lang") === "zh" ? "en" : "zh";
    applyLang(next);
  });

  // -------------------- SMOOTH SCROLL OFFSET FIX --------------------
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top: y, behavior: "smooth" });
    });
  });

  // -------------------- REVEAL ON SCROLL --------------------
  const revealCandidates = document.querySelectorAll(
    ".layer, .engine-card, .fusion-card, .ideology-card, .practice-card, .warp-stat, .stat, .band"
  );

  revealCandidates.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealCandidates.forEach((el) => io.observe(el));
  } else {
    revealCandidates.forEach((el) => el.classList.add("visible"));
  }
})();
