(() => {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const storedTheme = (() => {
    try {
      return localStorage.getItem("ironvault-theme");
    } catch (_) {
      return null;
    }
  })();
  const preferredTheme =
    storedTheme ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light");

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (themeToggle) {
      const isDark = theme === "dark";
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.textContent = isDark ? "☀" : "◐";
    }
  }

  applyTheme(preferredTheme);
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("ironvault-theme", next);
      } catch (_) {
        // Ignore storage failures in private browsing.
      }
    });
  }

  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const config = window.IRONVAULT_SITE || {};
  const repoUrl = (config.repoUrl || "").replace(/\/+$/, "");
  const docsRepoUrl = (config.docsRepoUrl || config.repoUrl || "").replace(/\/+$/, "");
  document.querySelectorAll("[data-repo-link]").forEach((link) => {
    const suffix = link.getAttribute("data-repo-link") || "";
    const base = link.getAttribute("data-repo-base") === "docs" ? docsRepoUrl : repoUrl;
    if (!base) {
      const container = link.closest("li") || link;
      container.hidden = true;
      return;
    }
    link.href = base + (suffix ? "/" + suffix.replace(/^\/+/, "") : "");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = button.closest(".code-card")?.querySelector("code");
      if (!target) return;
      const text = target.textContent || "";
      const original = button.textContent;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement("textarea");
          area.value = text;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          area.remove();
        }
        button.textContent = "Copied";
        window.setTimeout(() => {
          button.textContent = original;
        }, 1400);
      } catch (_) {
        button.textContent = "Select & copy";
        window.setTimeout(() => {
          button.textContent = original;
        }, 1600);
      }
    });
  });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  if ("IntersectionObserver" in window) {
    const links = [...document.querySelectorAll('.nav-links a[href^="#"]')].filter(
      (link) => (link.getAttribute("href") || "").length > 1
    );
    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    if (sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach((link) => {
              const active = link.getAttribute("href") === "#" + entry.target.id;
              link.classList.toggle("is-active", active);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((section) => observer.observe(section));
    }
  }
})();
