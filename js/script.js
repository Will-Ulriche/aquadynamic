/**
 * Clinique AquaDynamic - Interactions JavaScript Vanilla
 * Léger, sans dépendance externe, accessible.
 */

(function () {
  "use strict";

  // Indique au CSS que JS est actif (pour les animations au défilement progressives)
  document.documentElement.classList.add("js-ready");

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const yearSpan = document.getElementById("current-year");

  /* ------------------------------------------------------------------------
     1. Année dynamique dans le copyright du footer (depuis 2022)
     ------------------------------------------------------------------------ */
  if (yearSpan) {
    const startYear = 2022;
    const currentYear = new Date().getFullYear();
    yearSpan.textContent =
      currentYear > startYear ? `${startYear} – ${currentYear}` : String(startYear);
  }

  /* ------------------------------------------------------------------------
     2. Effet visuel du header au défilement
     ------------------------------------------------------------------------ */
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     3. Menu hamburger mobile accessible
     ------------------------------------------------------------------------ */
  const closeMenu = () => {
    if (!navToggle || !navMenu) return;
    navToggle.classList.remove("is-open");
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Ouvrir le menu de navigation");
    document.body.classList.remove("menu-open");
  };

  const toggleMenu = () => {
    if (!navToggle || !navMenu) return;
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"
    );
    document.body.classList.toggle("menu-open", isOpen);
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", toggleMenu);

    // Ferme le menu quand on clique sur un lien de navigation ou le CTA du menu
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Ferme avec la touche Échap
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });

    // Ferme si on repasse en affichage desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && navMenu.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Mise en évidence du lien actif dans la navigation au défilement
     ------------------------------------------------------------------------ */
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const linkById = new Map();
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        linkById.set(href.slice(1), link);
      }
    });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeLink = linkById.get(entry.target.id);
          if (!activeLink) return;
          navLinks.forEach((item) => item.classList.remove("is-active"));
          activeLink.classList.add("is-active");
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Animations douces d'apparition au défilement
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window && revealElements.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }
})();
