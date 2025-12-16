/* ===== Theme: Tailwind dark mode via class =====
 * Make sure tailwind.config.js has:  darkMode: 'class'
 */
(function () {
    const root = document.documentElement;
    const storageKey = "moije-theme";
    const saved = localStorage.getItem(storageKey);
  
    function applyTheme(mode) {
      if (mode === "dark") root.classList.add("dark");
      else root.classList.remove("dark");
    }
  
    // prefer saved; fallback to user preference
    if (saved) applyTheme(saved);
    else applyTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  
    function toggleTheme() {
      const isDark = root.classList.toggle("dark");
      localStorage.setItem(storageKey, isDark ? "dark" : "light");
    }
  
    const t1 = document.getElementById("themeToggle");
    const t2 = document.getElementById("themeToggleMobile");
    t1 && t1.addEventListener("click", toggleTheme);
    t2 && t2.addEventListener("click", toggleTheme);
  })();
  
  /* ===== Mobile menu ===== */
  (function () {
    const btn = document.getElementById("hamburger");
    const menu = document.getElementById("mobileMenu");
    if (!btn || !menu) return;
    btn.addEventListener("click", () => {
      menu.classList.toggle("hidden");
    });
  })();
  
  /* ===== Active link highlighting ===== */
  (function () {
    const links = document.querySelectorAll(".nav-link");
    const sections = Array.from(links)
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);
  
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const id = "#" + e.target.id;
          const link = document.querySelector(`a[href="${id}"]`);
          if (!link) return;
          if (e.isIntersecting) {
            links.forEach((l) => l.classList.remove("text-sky-700"));
            link.classList.add("text-sky-700");
          }
        });
      },
      { rootMargin: "-50% 0px -40% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => sec && observer.observe(sec));
  })();
  
  /* ===== AOS (scroll animations) ===== */
  AOS.init({
    duration: 700,
    once: true,
    offset: 80,
  });
  
  /* ===== Footer year ===== */
  document.getElementById("year").textContent = new Date().getFullYear();
  