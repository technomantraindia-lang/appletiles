document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const drawer = document.getElementById("mobile-nav-drawer");
  const ctaGroup = document.querySelector(".header-cta-group");
  const ctaLinks = ctaGroup ? ctaGroup.querySelectorAll("a") : [];
  const glassNav = document.querySelector(".header-nav");
  const navLinks = glassNav ? glassNav.querySelectorAll(".nav-link") : [];
  const filterButtons = document.querySelectorAll(".filter-pill");
  const collectionsGrid = document.querySelector(".collections-grid");
  const collectionCards = document.querySelectorAll(".collection-item");
  const footerFilterLinks = document.querySelectorAll("[data-footer-filter]");
  const copyEmailBtn = document.querySelector("[data-copy-email]");

  // Synchronize hover elevation between "Contact Us" pill and its companion arrow circle
  if (ctaGroup && ctaLinks.length) {
    ctaLinks.forEach((link) => {
      link.addEventListener("mouseenter", () => ctaGroup.classList.add("is-hovered"));
      link.addEventListener("mouseleave", () => ctaGroup.classList.remove("is-hovered"));
    });
  }

  // Pointer-reactive specular refraction inside the Liquid Glass nav bar
  if (glassNav) {
    glassNav.addEventListener("pointermove", (event) => {
      const rect = glassNav.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      glassNav.style.setProperty("--glass-x", `${x.toFixed(1)}%`);
      glassNav.style.setProperty("--glass-y", `${y.toFixed(1)}%`);
      glassNav.style.setProperty("--glass-active", "1");
    });

    glassNav.addEventListener("pointerleave", () => {
      glassNav.style.setProperty("--glass-active", "0");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.forEach((item) => item.classList.remove("is-active"));
        link.classList.add("is-active");
      });
    });
  }

  // Shared helper to apply a collection filter category cleanly
  const applyCollectionFilter = (filter) => {
    if (!filterButtons.length || !collectionsGrid || !collectionCards.length) return;

    filterButtons.forEach((btn) => {
      const isMatch = (btn.dataset.filter || "all") === filter;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    let visibleCount = 0;
    collectionCards.forEach((card) => {
      const categories = (card.dataset.categories || "").split(/\s+/);
      const show = filter === "all" || categories.includes(filter);
      card.classList.toggle("is-hidden", !show);
      if (show) visibleCount += 1;
    });

    collectionsGrid.classList.toggle("is-filtered", filter !== "all" && visibleCount > 1);
    collectionsGrid.classList.toggle("is-filtered-single", filter !== "all" && visibleCount === 1);
  };

  // Interactive category filter pills in Our Collections
  if (filterButtons.length && collectionsGrid && collectionCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        applyCollectionFilter(button.dataset.filter || "all");
      });
    });
  }

  // Footer collection shortcuts also pre-select the matching collection filter
  if (footerFilterLinks.length) {
    footerFilterLinks.forEach((link) => {
      link.addEventListener("click", () => {
        applyCollectionFilter(link.dataset.footerFilter || "all");
      });
    });
  }

  // Click-to-copy email button in footer
  if (copyEmailBtn) {
    let resetTimer;
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.copyEmail || "sales@appletiles.com";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied";
        copyEmailBtn.classList.add("is-copied");
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
          copyEmailBtn.classList.remove("is-copied");
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Accessible mobile navigation drawer toggle
  if (menuBtn && drawer) {
    const setDrawerOpen = (isOpen) => {
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      drawer.hidden = !isOpen;
    };

    menuBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isExpanded);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (!drawer.hidden && !drawer.contains(event.target) && !menuBtn.contains(event.target)) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });
  }
});
