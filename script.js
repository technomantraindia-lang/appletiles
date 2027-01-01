document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const drawer = document.getElementById("mobile-nav-drawer");
  const ctaGroup = document.querySelector(".header-cta-group");
  const ctaLinks = ctaGroup ? ctaGroup.querySelectorAll("a") : [];
  const glassNav = document.querySelector(".header-nav");
  const navLinks = glassNav ? glassNav.querySelectorAll(".nav-link") : [];
  const navDropdowns = glassNav ? glassNav.querySelectorAll(".nav-dropdown") : [];
  const mobileAccordions = drawer ? drawer.querySelectorAll(".mobile-nav-accordion") : [];
  const filterButtons = document.querySelectorAll(".filter-pill");
  const collectionsGrid = document.querySelector(".collections-grid");
  const collectionCards = document.querySelectorAll(".collection-item");
  const footerFilterLinks = document.querySelectorAll("[data-footer-filter]");
  const copyEmailBtns = document.querySelectorAll("[data-copy-email]");
  const inquiryTypeBtns = document.querySelectorAll("[data-inquiry-type]");
  const inquiryTypeInput = document.getElementById("inquiry-type-input");
  const inquiryForm = document.getElementById("contact-inquiry-form");
  const inquiryFeedback = document.getElementById("inquiry-feedback");
  const whatsappBtn = document.getElementById("btn-whatsapp-inquiry");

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
        if (link.tagName === "A") {
          navLinks.forEach((item) => item.classList.remove("is-active"));
          link.classList.add("is-active");
        }
      });
    });
  }

  // Accessible click/Escape handling for header dropdown menus
  if (navDropdowns.length) {
    const closeAllDropdowns = () => {
      navDropdowns.forEach((dd) => {
        dd.classList.remove("is-open");
        const trigger = dd.querySelector(".nav-dropdown-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      });
    };

    navDropdowns.forEach((dd) => {
      const trigger = dd.querySelector(".nav-dropdown-trigger");
      if (!trigger) return;

      if (trigger.tagName === "BUTTON") {
        trigger.addEventListener("click", (event) => {
          event.stopPropagation();
          const willOpen = !dd.classList.contains("is-open");
          closeAllDropdowns();
          if (willOpen) {
            dd.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
          }
        });
      }

      dd.querySelectorAll(".nav-dropdown-item").forEach((item) => {
        item.addEventListener("click", () => closeAllDropdowns());
      });
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".nav-dropdown")) {
        closeAllDropdowns();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeAllDropdowns();
      }
    });
  }

  // Mobile drawer accordion toggles for Corporate & Utilities & Export
  if (mobileAccordions.length) {
    mobileAccordions.forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        const sub = btn.nextElementSibling;
        if (!sub) return;
        const willOpen = sub.hidden;
        sub.hidden = !willOpen;
        btn.setAttribute("aria-expanded", String(willOpen));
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

  // Click-to-copy email buttons (header/cards/footer)
  if (copyEmailBtns.length) {
    copyEmailBtns.forEach((btn) => {
      let resetTimer;
      btn.addEventListener("click", async () => {
        const email = btn.dataset.copyEmail || "sales@appletiles.com";
        try {
          await navigator.clipboard.writeText(email);
          btn.textContent = "Copied";
          btn.classList.add("is-copied");
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            btn.textContent = "Copy";
            btn.classList.remove("is-copied");
          }, 2000);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      });
    });
  }

  // Contact page: inquiry type pill selector & static mail/WhatsApp builder
  if (inquiryTypeBtns.length && inquiryTypeInput) {
    inquiryTypeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.inquiryType || "Export / FCL Container";
        inquiryTypeInput.value = type;
        inquiryTypeBtns.forEach((item) => {
          const active = item === btn;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
      });
    });
  }

  if (inquiryForm && inquiryFeedback) {
    const buildSummary = () => {
      const data = new FormData(inquiryForm);
      const name = String(data.get("name") || "").trim();
      const company = String(data.get("company") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const location = String(data.get("location") || "").trim();
      const series = String(data.get("series") || "").trim();
      const inquiryType = String(data.get("inquiryType") || "General Inquiry").trim();
      const message = String(data.get("message") || "").trim();
      return {
        name,
        email,
        phone,
        message,
        inquiryType,
        summary: [
          `Inquiry Type: ${inquiryType}`,
          `Name: ${name}`,
          company ? `Company: ${company}` : null,
          `Email: ${email}`,
          `Phone / WhatsApp: ${phone}`,
          location ? `Location: ${location}` : null,
          `Tile Series: ${series}`,
          "",
          "Details:",
          message,
        ]
          .filter((line) => line !== null)
          .join("\n"),
      };
    };

    const updateWhatsappHref = () => {
      if (!whatsappBtn) return;
      const { name, summary } = buildSummary();
      const text = name ? `Hello Apple Tiles,\n\n${summary}` : "Hello Apple Tiles, I would like to inquire about ceramic border and floor tiles.";
      whatsappBtn.href = `https://wa.me/919825509087?text=${encodeURIComponent(text)}`;
    };

    inquiryForm.addEventListener("input", updateWhatsappHref);

    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const { name, email, phone, message, inquiryType, summary } = buildSummary();

      if (!name || !email || !phone || !message) {
        inquiryFeedback.hidden = false;
        inquiryFeedback.className = "inquiry-feedback is-error";
        inquiryFeedback.textContent = "Please fill in your name, email, phone/WhatsApp, and requirement details.";
        return;
      }

      const subject = `${inquiryType} — ${name} (Apple Tiles Website)`;
      window.location.href = `mailto:sales@appletiles.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
      updateWhatsappHref();

      inquiryFeedback.hidden = false;
      inquiryFeedback.className = "inquiry-feedback is-success";
      inquiryFeedback.innerHTML =
        '<span>Your email app has been opened with your inquiry ready to send to <strong>sales@appletiles.com</strong>.</span>' +
        '<button type="button" class="btn-copy-summary">Copy Summary</button>';

      const copySummaryBtn = inquiryFeedback.querySelector(".btn-copy-summary");
      if (copySummaryBtn) {
        copySummaryBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(summary);
            copySummaryBtn.textContent = "Copied";
          } catch {
            copySummaryBtn.textContent = "Ready in email";
          }
        });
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

  // Collection Catalog Page: Category + Border sub-series filtering, live search & lightbox
  const catalogGrid = document.getElementById("product-catalog-grid");
  const catButtons = document.querySelectorAll("[data-cat].filter-pill");
  const subSeriesButtons = document.querySelectorAll("[data-series].subfilter-pill");
  const borderSubtabs = document.getElementById("border-subtabs");
  const catalogCards = catalogGrid ? catalogGrid.querySelectorAll(".product-card") : [];
  const catalogSearch = document.getElementById("catalog-search");
  const catalogStatus = document.getElementById("catalog-status");
  const catalogEmpty = document.getElementById("catalog-empty");
  const catalogResetBtn = document.getElementById("catalog-reset-btn");
  const lightbox = document.getElementById("product-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxSpec = document.getElementById("lightbox-spec");
  const lightboxDesc = document.getElementById("lightbox-desc");

  if (catalogGrid && catalogCards.length) {
    let activeCat = "all"; // "all" | "border" | "floor"
    let activeSeries = "all"; // "all" | "plain" | "printed" | "digital" | "export"
    let searchTerm = "";

    const renderCatalog = () => {
      let visible = 0;
      const query = searchTerm.trim().toLowerCase();

      catalogCards.forEach((card) => {
        const series = card.dataset.series || "";
        const isFloor = series === "floor";
        const title = (card.dataset.title || card.textContent || "").toLowerCase();
        const sub = (card.querySelector(".product-sub")?.textContent || "").toLowerCase();

        const matchesCat =
          activeCat === "all" ||
          (activeCat === "floor" && isFloor) ||
          (activeCat === "border" && !isFloor);
        const matchesSeries = activeSeries === "all" || series === activeSeries;
        const matchesQuery = !query || title.includes(query) || sub.includes(query) || series.includes(query);

        const show = matchesCat && matchesSeries && matchesQuery;
        card.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });

      if (borderSubtabs) {
        borderSubtabs.hidden = activeCat === "floor";
      }

      if (catalogStatus) {
        catalogStatus.textContent =
          visible === catalogCards.length
            ? `Showing all ${visible} featured designs`
            : `Showing ${visible} of ${catalogCards.length} designs`;
      }
      if (catalogEmpty) {
        catalogEmpty.hidden = visible > 0;
      }
    };

    const syncButtons = () => {
      catButtons.forEach((btn) => {
        const match = (btn.dataset.cat || "all") === activeCat;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-pressed", String(match));
      });
      subSeriesButtons.forEach((btn) => {
        const match = (btn.dataset.series || "") === activeSeries;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-pressed", String(match));
      });
    };

    const setCategory = (cat) => {
      activeCat = cat || "all";
      activeSeries = "all";
      syncButtons();
      renderCatalog();
    };

    const setSubSeries = (series) => {
      if (activeSeries === series) {
        activeSeries = "all";
      } else {
        activeCat = "border";
        activeSeries = series;
      }
      syncButtons();
      renderCatalog();
    };

    catButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.dataset.cat || "all");
      });
    });

    subSeriesButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setSubSeries(btn.dataset.series || "all");
      });
    });

    if (catalogSearch) {
      catalogSearch.addEventListener("input", () => {
        searchTerm = catalogSearch.value;
        renderCatalog();
      });
    }

    if (catalogResetBtn) {
      catalogResetBtn.addEventListener("click", () => {
        searchTerm = "";
        if (catalogSearch) catalogSearch.value = "";
        setCategory("all");
      });
    }

    // Hero mosaic cards jump smoothly to #catalog-explorer and activate their series
    document.querySelectorAll("[data-jump-series]").forEach((jumpBtn) => {
      jumpBtn.addEventListener("click", () => {
        const target = jumpBtn.dataset.jumpSeries || "all";
        if (target === "floor") {
          setCategory("floor");
        } else {
          setSubSeries(target);
        }
        const explorer = document.getElementById("catalog-explorer");
        if (explorer) explorer.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Apply ?series= URL parameter if navigated from footer/homepage cards
    const params = new URLSearchParams(window.location.search);
    const initialSeries = params.get("series");
    if (initialSeries === "floor") {
      setCategory("floor");
    } else if (initialSeries === "border") {
      setCategory("border");
    } else if (initialSeries && ["digital", "export", "plain", "printed"].includes(initialSeries)) {
      setSubSeries(initialSeries);
    }
  }

  // Shared Quick-View Lightbox across collection.html, catalog.html, and gallery.html
  if (lightbox && lightboxImg && lightboxTitle && lightboxSpec && lightboxDesc) {
    const allPreviewCards = document.querySelectorAll(".product-card, .gallery-card");
    const closeLightbox = () => {
      lightbox.hidden = true;
    };

    allPreviewCards.forEach((card) => {
      const previewBtn = card.querySelector(".product-preview-btn");
      const img = card.querySelector(".gallery-media img, .product-thumb img");
      const name = card.querySelector(".product-name")?.textContent || "";
      const sub = card.querySelector(".product-sub")?.textContent || "";
      const spec = card.dataset.spec || "";

      if (previewBtn && img) {
        previewBtn.addEventListener("click", () => {
          lightboxImg.src = img.getAttribute("src") || "";
          lightboxImg.alt = img.getAttribute("alt") || name;
          lightboxTitle.textContent = name;
          lightboxSpec.textContent = spec;
          lightboxDesc.textContent = sub;
          lightbox.hidden = false;
        });
      }
    });

    lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  // Gallery Page: Category filtering
  const galleryGrid = document.getElementById("gallery-masonry-grid");
  const galleryFilterBtns = document.querySelectorAll("[data-gallery-filter]");
  if (galleryGrid && galleryFilterBtns.length) {
    const galleryCards = galleryGrid.querySelectorAll(".gallery-card");
    galleryFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.galleryFilter || "all";
        galleryFilterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        galleryCards.forEach((card) => {
          const match = cat === "all" || card.dataset.galleryCat === cat;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  // Utilities & Export Page: Tile Box & Area Calculator + FCL Reference
  const calcFormat = document.getElementById("calc-format");
  const calcArea = document.getElementById("calc-area");
  const calcPcsBox = document.getElementById("calc-pcs-box");
  const unitButtons = document.querySelectorAll("[data-unit]");
  const wastageButtons = document.querySelectorAll("[data-wastage]");
  const resTiles = document.getElementById("res-tiles");
  const resBoxes = document.getElementById("res-boxes");
  const resCoverage = document.getElementById("res-coverage");
  const resWeight = document.getElementById("res-weight");
  const btnCopyCalc = document.getElementById("btn-copy-calc");

  if (calcFormat && calcArea && calcPcsBox && resTiles && resBoxes && resCoverage && resWeight) {
    let unit = "sqft";
    let wastagePct = 0;

    // Export packing benchmarks:
    // Border 100x600mm = 15 pcs/box (0.9 sqm, 12 kg -> 0.06 sqm & 0.8 kg/pc)
    // Floor 300x300mm  = 10 pcs/box (0.9 sqm, 14.20 kg -> 0.09 sqm & 1.42 kg/pc)
    const TILE_SPECS = {
      border: { sqmPerTile: 0.06, kgPerTile: 0.8, defaultPcsBox: 15 },
      floor: { sqmPerTile: 0.09, kgPerTile: 1.42, defaultPcsBox: 10 },
    };

    const computeEstimate = () => {
      const fmt = calcFormat.value === "floor" ? "floor" : "border";
      const spec = TILE_SPECS[fmt];
      const rawArea = Math.max(0, parseFloat(calcArea.value) || 0);
      const pcsPerBox = Math.max(1, parseInt(calcPcsBox.value, 10) || spec.defaultPcsBox);

      const areaSqm = unit === "sqft" ? rawArea * 0.092903 : rawArea;
      const effectiveSqm = areaSqm * (1 + wastagePct / 100);
      const tilesNeeded = Math.ceil(effectiveSqm / spec.sqmPerTile);
      const boxesNeeded = Math.ceil(tilesNeeded / pcsPerBox);
      const actualSqm = tilesNeeded * spec.sqmPerTile;
      const estKg = Math.round(tilesNeeded * spec.kgPerTile);

      resTiles.textContent = `${tilesNeeded.toLocaleString()} pcs`;
      resBoxes.textContent = `${boxesNeeded.toLocaleString()} boxes`;
      resCoverage.textContent = `${actualSqm.toFixed(1)} sq.m`;
      resWeight.textContent = `~${estKg.toLocaleString()} kg`;

      return { fmt, rawArea, unit, wastagePct, pcsPerBox, tilesNeeded, boxesNeeded, actualSqm, estKg };
    };

    unitButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        unit = btn.dataset.unit === "sqm" ? "sqm" : "sqft";
        unitButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        computeEstimate();
      });
    });

    wastageButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        wastagePct = parseInt(btn.dataset.wastage || "0", 10) || 0;
        wastageButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        computeEstimate();
      });
    });

    calcFormat.addEventListener("change", () => {
      const fmt = calcFormat.value === "floor" ? "floor" : "border";
      calcPcsBox.value = String(TILE_SPECS[fmt].defaultPcsBox);
      computeEstimate();
    });

    [calcArea, calcPcsBox].forEach((el) => {
      el.addEventListener("input", computeEstimate);
      el.addEventListener("change", computeEstimate);
    });

    if (btnCopyCalc) {
      let calcTimer;
      btnCopyCalc.addEventListener("click", async () => {
        const e = computeEstimate();
        const label = e.fmt === "floor" ? '12"x12" Floor Tiles' : '4"x24" Border Tiles';
        const text = `Apple Tiles Estimate: ${label} | Input: ${e.rawArea} ${e.unit} (+${e.wastagePct}%) | ${e.tilesNeeded} pcs (${e.boxesNeeded} boxes @ ${e.pcsPerBox} pcs/box) | ~${e.estKg} kg`;
        try {
          await navigator.clipboard.writeText(text);
          btnCopyCalc.textContent = "Copied";
          clearTimeout(calcTimer);
          calcTimer = setTimeout(() => {
            btnCopyCalc.textContent = "Copy Estimate";
          }, 2000);
        } catch {
          btnCopyCalc.textContent = "Ready";
        }
      });
    }

    computeEstimate();
  }

  // FCL Reference Switcher on utilities-export.html
  const fclBtns = document.querySelectorAll("[data-fcl]");
  const fclFmtBtns = document.querySelectorAll("[data-fcl-fmt]");
  const fclArea = document.getElementById("fcl-area");
  const fclBoxes = document.getElementById("fcl-boxes");
  const fclPallets = document.getElementById("fcl-pallets");
  const fclWeight = document.getElementById("fcl-weight");

  if (fclBtns.length && fclFmtBtns.length && fclArea && fclBoxes && fclPallets && fclWeight) {
    const FCL_DATA = {
      "20ft": {
        border: { area: "2,073.6 sq.m", boxes: "2,304 Boxes", pallets: '24 Pallets (43.5"×34")', weight: "27,700 Kg" },
        floor: { area: "1,526.4 sq.m", boxes: "1,696 Boxes", pallets: '53 Pallets (40.5"×31.5")', weight: "24,120 Kg" },
      },
      "40ft": {
        border: { area: "2,073.6 sq.m", boxes: "2,304 Boxes (Wt. Cap)", pallets: '24 Pallets (43.5"×34")', weight: "27,700 Kg (Max Payload)" },
        floor: { area: "1,526.4 sq.m", boxes: "1,696 Boxes (Wt. Cap)", pallets: '53 Pallets (40.5"×31.5")', weight: "24,120 Kg (Max Payload)" },
      },
    };

    let activeFcl = "20ft";
    let activeFclFmt = "border";

    const renderFcl = () => {
      const d = FCL_DATA[activeFcl]?.[activeFclFmt];
      if (!d) return;
      fclArea.textContent = d.area;
      fclBoxes.textContent = d.boxes;
      fclPallets.textContent = d.pallets;
      fclWeight.textContent = d.weight;
    };

    fclBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFcl = btn.dataset.fcl === "40ft" ? "40ft" : "20ft";
        fclBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderFcl();
      });
    });

    fclFmtBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFclFmt = btn.dataset.fclFmt === "floor" ? "floor" : "border";
        fclFmtBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderFcl();
      });
    });
  }

  // Technical Specifications Page: Format filter tabs (Both / 100x600 Border / 300x300 Floor)
  const specFilterBtns = document.querySelectorAll("[data-spec-filter]");
  const specPanels = document.querySelectorAll("[data-spec-panel]");
  if (specFilterBtns.length && specPanels.length) {
    specFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.specFilter || "all";
        specFilterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        specPanels.forEach((panel) => {
          const show = target === "all" || panel.dataset.specPanel === target;
          panel.hidden = !show;
        });
      });
    });
  }
});
