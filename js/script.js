(() => {
  const menuToggle = document.querySelector(".nav-toggle");
  const navigation = document.querySelector("#primary-navigation");
  const header = document.querySelector(".site-header");

  if (menuToggle && navigation) {
    const closeMenu = (returnFocus = false) => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
      if (returnFocus) menuToggle.focus();
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (menuToggle.getAttribute("aria-expanded") === "true" && header && !header.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu(true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 940) closeMenu();
    });
  }

  const certificateDialog = document.querySelector(".certificate-dialog");
  const dialogImage = certificateDialog?.querySelector(".dialog-image");
  const dialogClose = certificateDialog?.querySelector(".dialog-close");

  if (certificateDialog && dialogImage) {
    document.querySelectorAll("[data-certificate]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const source = trigger.getAttribute("data-certificate");
        if (!source) return;

        if (typeof certificateDialog.showModal !== "function") {
          window.open(source, "_blank", "noopener,noreferrer");
          return;
        }

        dialogImage.src = source;
        dialogImage.alt = trigger.getAttribute("data-certificate-alt") || "Certificate image";
        certificateDialog.showModal();
      });
    });

    dialogClose?.addEventListener("click", () => certificateDialog.close());

    certificateDialog.addEventListener("click", (event) => {
      if (event.target === certificateDialog) certificateDialog.close();
    });

    certificateDialog.addEventListener("close", () => {
      dialogImage.removeAttribute("src");
      dialogImage.alt = "";
    });
  }

  const contactSection = document.querySelector("#contact");
  const calendlyWidget = document.querySelector(".calendly-inline-widget");

  if (contactSection && calendlyWidget) {
    let calendlyRequested = false;

    const loadCalendly = () => {
      if (calendlyRequested) return;
      calendlyRequested = true;

      const calendlyStylesheet = document.createElement("link");
      calendlyStylesheet.rel = "stylesheet";
      calendlyStylesheet.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.append(calendlyStylesheet);

      const calendlyScript = document.createElement("script");
      calendlyScript.src = "https://assets.calendly.com/assets/external/widget.js";
      calendlyScript.async = true;
      document.body.append(calendlyScript);
    };

    if ("IntersectionObserver" in window) {
      const contactObserver = new IntersectionObserver((entries, observer) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadCalendly();
          observer.disconnect();
        }
      }, { rootMargin: "360px 0px" });

      contactObserver.observe(contactSection);
    } else {
      loadCalendly();
    }
  }
})();
