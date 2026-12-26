// @ts-check
(() => {
  const doc = document;

  const menuToggle = /** @type {HTMLElement | null} */ (
    doc.querySelector(".menu-toggle") ||
      doc.querySelector("[data-menu-toggle]") ||
      doc.querySelector("#menu-toggle")
  );

  const drawer = /** @type {HTMLElement | null} */ (
    doc.querySelector(".navigation-drawer") ||
      doc.querySelector("[data-navigation-drawer]") ||
      doc.querySelector("aside.drawer") ||
      doc.querySelector("nav.drawer")
  );

  const closeMenuBtn = /** @type {HTMLElement | null} */ (
    drawer?.querySelector(".close-menu") ||
      doc.querySelector(".close-menu") ||
      doc.querySelector("[data-close-menu]")
  );

  // Ensure a dedicated backdrop exists without blurring the drawer itself
  let backdrop = /** @type {HTMLElement | null} */ (
    doc.querySelector(".nav-backdrop") || doc.querySelector("[data-nav-backdrop]")
  );

  if (!backdrop && drawer) {
    backdrop = doc.createElement("div");
    backdrop.className = "nav-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.style.position = "fixed";
    backdrop.style.inset = "0";
    backdrop.style.zIndex = "1000";
    backdrop.style.background = "rgba(2, 6, 16, 0.58)";
    backdrop.style.backdropFilter = "blur(6px)";
    backdrop.style.setProperty("-webkit-backdrop-filter", "blur(6px)");
    backdrop.style.opacity = "0";
    backdrop.style.visibility = "hidden";
    backdrop.style.pointerEvents = "none";
    backdrop.style.transition = "opacity 220ms ease, visibility 220ms ease";
    doc.body.appendChild(backdrop);
  }

  // Keep drawer above backdrop & header stacking contexts
  if (drawer) {
    if (!drawer.style.zIndex) {
      drawer.style.zIndex = "1003";
    }
    if (!drawer.getAttribute("role")) {
      drawer.setAttribute("role", "dialog");
    }
    drawer.setAttribute("aria-modal", "true");
  }

  /** @type {HTMLElement | null} */
  let lastFocusedElement = null;

  /** @param {boolean} isOpen */
  const setBackdropState = (isOpen) => {
    if (!backdrop) return;
    backdrop.classList.toggle("is-open", isOpen);
    backdrop.setAttribute("aria-hidden", String(!isOpen));
    backdrop.style.opacity = isOpen ? "1" : "0";
    backdrop.style.visibility = isOpen ? "visible" : "hidden";
    backdrop.style.pointerEvents = isOpen ? "auto" : "none";
  };

  const isDrawerOpen = () => Boolean(drawer && drawer.classList.contains("is-open"));

  const openDrawer = () => {
    if (!drawer) return;
    lastFocusedElement =
      doc.activeElement instanceof HTMLElement ? doc.activeElement : null;

    drawer.classList.add("is-open");
    drawer.removeAttribute("hidden");
    drawer.setAttribute("aria-hidden", "false");

    doc.body.classList.add("nav-open", "drawer-open", "menu-open");
    doc.body.style.overflow = "hidden";

    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.classList.add("is-active");
    }

    setBackdropState(true);

    const focusTarget = /** @type {HTMLElement | null} */ (
      closeMenuBtn ||
        drawer.querySelector("a, button, [tabindex]:not([tabindex='-1'])")
    );
    if (focusTarget) {
      requestAnimationFrame(() => focusTarget.focus());
    }
  };

  const closeDrawer = ({ restoreFocus = true } = {}) => {
    if (!drawer) return;

    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");

    doc.body.classList.remove("nav-open", "drawer-open", "menu-open");
    doc.body.style.overflow = "";

    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.classList.remove("is-active");
    }

    setBackdropState(false);

    if (restoreFocus && lastFocusedElement) {
      const targetToFocus = lastFocusedElement;
      requestAnimationFrame(() => targetToFocus.focus());
    }
    lastFocusedElement = null;
  };

  /** @param {Event} [event] */
  const toggleDrawer = (event) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (isDrawerOpen()) {
      closeDrawer();
    } else {
      openDrawer();
    }
  };

  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
    if (drawer?.id && !menuToggle.getAttribute("aria-controls")) {
      menuToggle.setAttribute("aria-controls", drawer.id);
    }
    menuToggle.addEventListener("click", toggleDrawer);
  }

  if (closeMenuBtn) {
    closeMenuBtn.addEventListener("click", (event) => {
      event.preventDefault();
      closeDrawer();
    });
  }

  if (backdrop) {
    backdrop.addEventListener("click", () => closeDrawer());
  }

  // Close drawer when tapping outside drawer/toggle
  doc.addEventListener("click", (event) => {
    if (!isDrawerOpen()) return;
    const target = event.target instanceof Node ? event.target : null;
    if (
      !target ||
      drawer?.contains(target) ||
      menuToggle?.contains(target) ||
      backdrop?.contains(target)
    ) {
      return;
    }
    closeDrawer({ restoreFocus: false });
  });

  // Close drawer on Escape & keep Tab inside drawer while open
  doc.addEventListener("keydown", (event) => {
    if (!isDrawerOpen()) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeDrawer();
      return;
    }

    if (event.key === "Tab" && drawer) {
      const focusables = /** @type {HTMLElement[]} */ (
        Array.from(
          drawer.querySelectorAll(
            "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
          )
        )
      ).filter((el) => el.offsetParent !== null);

      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Close drawer after navigating via a link inside it
  if (drawer) {
    drawer.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest("a[href]");
      if (!link) return;
      closeDrawer({ restoreFocus: false });
    });
  }

  // Mark current page link in navigation
  const currentPage = (
    location.pathname.split("/").pop() || "index.html"
  ).toLowerCase();
  doc
    .querySelectorAll(".site-navigation a, .navigation-drawer a")
    .forEach((link) => {
      const href = (link.getAttribute("href") || "")
        .split("#")[0]
        .toLowerCase();
      if (href && href === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });

  // Copy code buttons
  doc.querySelectorAll(".copy-code").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const container = btn.closest(".code-block, .code-example");
      const codeEl =
        container?.querySelector("pre code") || container?.querySelector("pre");
      if (!codeEl) return;

      const text = codeEl.textContent || "";
      const originalLabel = btn.textContent || "Copy";

      try {
        if (!navigator.clipboard?.writeText) {
          throw new Error("Clipboard API unavailable");
        }
        await navigator.clipboard.writeText(text);
        btn.classList.remove("copy-error");
        btn.classList.add("copy-success");
        btn.textContent = "Copied";
      } catch {
        btn.classList.remove("copy-success");
        btn.classList.add("copy-error");
        btn.textContent = "Failed";
      }

      window.setTimeout(() => {
        btn.classList.remove("copy-success", "copy-error");
        btn.textContent = originalLabel;
      }, 1600);
    });
  });

  // Back-to-top button visibility & scroll
  const backToTop = /** @type {HTMLElement | null} */ (
    doc.querySelector(".back-to-top")
  );
  if (backToTop) {
    const syncBackToTop = () => {
      backToTop.hidden = window.scrollY < 320;
    };
    syncBackToTop();
    window.addEventListener("scroll", syncBackToTop, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
