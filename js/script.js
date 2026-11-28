/* ============================================================
   Md. Asif Iqbal — homepage interactions
   Mobile navigation · scroll state · scrollspy · reveal · lightbox
   ============================================================ */
(() => {
  "use strict";

  const root = document.documentElement;
  const body = document.body;
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.querySelector("#primary-navigation");
  const desktop = window.matchMedia("(min-width: 1020px)");

  /* ---- Mobile navigation ---- */
  if (toggle && menu) {
    const setMenu = (open, returnFocus = false) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      menu.classList.toggle("is-open", open);
      body.classList.toggle("nav-open", open);
      root.classList.toggle("nav-locked", open);
      if (!open && returnFocus) toggle.focus();
    };

    toggle.addEventListener("click", () => {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("click", (event) => {
      if (toggle.getAttribute("aria-expanded") === "true" && header && !header.contains(event.target)) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false, true);
      }
    });

    const resetOnDesktop = (event) => {
      if (event.matches) setMenu(false);
    };

    if (typeof desktop.addEventListener === "function") {
      desktop.addEventListener("change", resetOnDesktop);
    } else {
      desktop.addListener(resetOnDesktop);
    }
  }

  /* ---- Header elevation while the page is scrolled ---- */
  if (header) {
    let ticking = false;
    const syncHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(syncHeader);
        }
      },
      { passive: true }
    );
    syncHeader();
  }

  /* ---- Scrollspy for desktop navigation ---- */
  const navLinks = Array.from(document.querySelectorAll(".nav__menu a[href^='#']"));
  const spySections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && spySections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("is-active", active);
            if (active) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    spySections.forEach((section) => spy.observe(section));
  }

  /* ---- Reveal on scroll (progressive enhancement) ---- */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

  if (revealItems.length) {
    if ("IntersectionObserver" in window) {
      revealItems.forEach((item, index) => {
        item.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
      });

      const revealer = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0 }
      );

      revealItems.forEach((item) => revealer.observe(item));

      /* Safety net: content must never stay hidden if the observer
         is throttled, unsupported mid-session, or the page is printed. */
      const revealAll = () => revealItems.forEach((item) => item.classList.add("is-visible"));
      window.setTimeout(revealAll, 2600);
      window.addEventListener("beforeprint", revealAll);
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  }

  /* ---- Document lightbox ---- */
  const dialog = document.querySelector(".lightbox");
  const dialogImage = dialog?.querySelector("img");
  const dialogTitle = dialog?.querySelector("#lightbox-title");
  const dialogClose = dialog?.querySelector(".lightbox__close");
  let lastTrigger = null;

  if (dialog && dialogImage) {
    const openDialog = (trigger) => {
      const source = trigger.getAttribute("data-lightbox");
      if (!source) return;

      if (typeof dialog.showModal !== "function") {
        window.open(source, "_blank", "noopener,noreferrer");
        return;
      }

      lastTrigger = trigger;
      dialogImage.src = source;
      dialogImage.alt = trigger.querySelector("img")?.alt || "Document preview";
      if (dialogTitle) {
        dialogTitle.textContent = trigger.getAttribute("data-lightbox-title") || "Document preview";
      }
      dialog.showModal();
    };

    document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
      trigger.addEventListener("click", () => openDialog(trigger));
    });

    dialogClose?.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", () => {
      dialogImage.removeAttribute("src");
      dialogImage.alt = "";
      if (lastTrigger) lastTrigger.focus();
    });
  }

  /* ---- Footer year ---- */
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---- Mark JS-ready state ---- */
  root.classList.add("js-ready");
})();
