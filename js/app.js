// Shared UI components, scroll animations, counter, gallery & WhatsApp booking
(function () {
  const data = window.KRUTHIKA_DATA;
  if (!data) return;

  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  // 1. Render shared Header Navigation
  const headerMount = document.getElementById("site-header");
  if (headerMount) {
    headerMount.className = "site-header";
    headerMount.innerHTML = `
      <div class="container nav-inner">
        <a href="index.html" class="brand-lockup" aria-label="Kruthika Makeup Studio & Salon Home">
          <span class="brand-emblem">
            <img src="${data.brand.logo}" alt="Kruthika Makeup Studio Emblem" width="52" height="52">
          </span>
          <span class="brand-text-wrap">
            <span class="brand-name">Kruthika Makeup Studio</span>
            <span class="brand-tag">${data.brand.tagline}</span>
          </span>
        </a>

        <nav class="nav-links" id="primary-nav" aria-label="Primary Navigation">
          <a href="index.html" class="nav-link ${currentFile === "index.html" || currentFile === "" ? "active" : ""}">Home</a>
          <a href="menu.html" class="nav-link ${currentFile === "menu.html" ? "active" : ""}">Services</a>
          <a href="gallery.html" class="nav-link ${currentFile === "gallery.html" ? "active" : ""}">Gallery</a>
          <a href="index.html#branches" class="nav-link">Branches</a>
          <a href="index.html#reviews" class="nav-link">Reviews</a>
          <a href="booking.html" class="nav-link nav-link-mobile-book ${currentFile === "booking.html" ? "active" : ""}">Book a Visit</a>
        </nav>

        <div class="nav-actions">
          <a href="booking.html" class="btn btn-primary btn-sm">Book a Visit</a>
          <button class="mobile-toggle" id="mobile-toggle" aria-label="Toggle Menu" aria-expanded="false">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    `;

    const toggleBtn = document.getElementById("mobile-toggle");
    const navLinks = document.getElementById("primary-nav");
    if (toggleBtn && navLinks) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          toggleBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    window.addEventListener("scroll", () => {
      headerMount.classList.toggle("scrolled", window.scrollY > 24);
    }, { passive: true });
  }

  // 2. Render shared Footer
  const footerMount = document.getElementById("site-footer");
  if (footerMount) {
    footerMount.className = "site-footer";
    footerMount.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand-lockup" style="margin-bottom: 1rem;">
              <span class="brand-emblem">
                <img src="${data.brand.logo}" alt="Kruthika Makeup Studio Emblem" width="52" height="52">
              </span>
              <span class="brand-text-wrap">
                <span class="brand-name">Kruthika Makeup Studio & Salon</span>
                <span class="brand-tag">5.0 ★ Google Rated • 3 Branches</span>
              </span>
            </a>
            <p style="color: var(--ink-secondary); font-size: 0.92rem; max-width: 34ch; margin: 0 0 1rem;">
              Bridal artistry, Korean glass-skin facials, keratin smoothing, nail art, and hair styling across Bangarapet &amp; Kolar.
            </p>
            <div class="footer-social-row">
              <a href="${data.brand.instagramUrl}" target="_blank" rel="noopener noreferrer" class="footer-text-link">${data.brand.instagramHandle}</a>
              <span aria-hidden="true">•</span>
              <a href="${data.brand.instagram2Url}" target="_blank" rel="noopener noreferrer" class="footer-text-link">${data.brand.instagram2Handle}</a>
              <span aria-hidden="true">•</span>
              <a href="${data.brand.mapsUrl}" target="_blank" rel="noopener noreferrer" class="footer-text-link">Google Maps 5.0★</a>
            </div>
          </div>

          <div>
            <h3 class="font-serif" style="margin:0 0 0.85rem; font-size:1.15rem;">Section Pages</h3>
            <div style="display:grid; gap:0.45rem; font-size:0.92rem; color:var(--ink-secondary);">
              ${data.categories.map(c => `<a href="${c.page}" class="footer-link">${c.title}</a>`).join("")}
            </div>
          </div>

          <div>
            <h3 class="font-serif" style="margin:0 0 0.85rem; font-size:1.15rem;">Quick Links</h3>
            <div style="display:grid; gap:0.45rem; font-size:0.92rem; color:var(--ink-secondary);">
              <a href="menu.html">All Services &amp; Pricing</a>
              <a href="gallery.html">Client & Video Gallery</a>
              <a href="booking.html">Book an Appointment</a>
              <a href="index.html#branches">Our 3 Branches</a>
              <a href="index.html#reviews">Google Client Reviews</a>
              <a href="https://wa.me/${data.brand.whatsappNumber}" target="_blank" rel="noopener noreferrer">WhatsApp Concierge</a>
            </div>
          </div>

          <div>
            <h3 class="font-serif" style="margin:0 0 0.85rem; font-size:1.15rem;">Flagship Studio</h3>
            <p style="margin:0 0 0.6rem; font-size:0.9rem; color:var(--ink-secondary);">
              X5WM+V59, Harati Main Rd, Karahalli, Bangarapet, Karnataka 563114
            </p>
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.65rem;">
              <p style="margin:0; font-weight:700; color:var(--rose-deep);">
                ${data.brand.phone}
              </p>
              <a href="booking.html" class="btn btn-primary btn-sm">Reserve Your Visit →</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} Kruthika Makeup Studio &amp; Salon, Bangarapet &amp; Kolar, Karnataka. All Rights Reserved.</span>
          <span>Designed by <a href="https://saofal.com/" target="_blank" rel="noopener noreferrer" style="color:var(--rose-deep); font-weight:700; text-decoration:underline; text-underline-offset:3px;">SAOFAL</a></span>
        </div>
      </div>
    `;
  }

  // 3. Logo Intro Splash (Logo First -> Shop Name Slowly -> Full-Wide Hero)
  const introEl = document.getElementById("logo-intro");
  if (introEl) {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let introTimer = null;

    const dismissIntro = () => {
      if (introTimer) {
        clearTimeout(introTimer);
        introTimer = null;
      }
      introEl.classList.add("is-hidden");
      document.body.style.overflow = "";
      document.body.classList.add("intro-complete");
    };

    const skipBtn = document.getElementById("intro-skip");
    if (skipBtn) skipBtn.addEventListener("click", dismissIntro);

    const hasHash = Boolean(window.location.hash);

    if (prefersReducedMotion || hasHash) {
      dismissIntro();
    } else {
      document.body.style.overflow = "hidden";
      introTimer = setTimeout(dismissIntro, 4100);
    }
  } else {
    document.body.classList.add("intro-complete");
  }

  // 4. Bidirectional Scroll Reveal Fade Animation
  const observeReveals = () => {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -36px 0px" });
    items.forEach(el => io.observe(el));
  };
  window.kruthikaObserveReveals = observeReveals;
  observeReveals();

  // 5. Animated Counter (1500+ Clients & Milestones)
  const counters = document.querySelectorAll("[data-count-to]");
  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseFloat(el.dataset.countTo || "0");
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const suffix = el.dataset.suffix || "";
      const duration = 1800;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = target * eased;
        el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-IN")) + suffix;
        if (progress < 1) {
          el._countRaf = requestAnimationFrame(tick);
        }
      };
      if (el._countRaf) cancelAnimationFrame(el._countRaf);
      el._countRaf = requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const counterIo = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
          }
        });
      }, { threshold: 0.25 });
      counters.forEach(c => counterIo.observe(c));
    } else {
      counters.forEach(c => {
        const target = parseFloat(c.dataset.countTo || "0");
        const decimals = parseInt(c.dataset.decimals || "0", 10);
        c.textContent = (decimals ? target.toFixed(decimals) : target.toLocaleString("en-IN")) + (c.dataset.suffix || "");
      });
    }
  }

  // 6. Clean Text-First Luxury Service Card Builder (Menu-only view)
  window.createServiceCardHTML = function (item) {
    return `
      <article class="service-card reveal">
        <div class="service-body">
          <div>
            <div class="service-head">
              <h3 class="service-title">${item.name}</h3>
              <span class="service-kn">${item.kn}</span>
            </div>
            <p class="service-desc">${item.desc}</p>
          </div>
          <div class="service-foot">
            <span class="service-price">${item.price}</span>
          </div>
        </div>
      </article>
    `;
  };

  // 7. Reusable Real Client & Service Gallery Card Builder + Full-Image Lightbox
  const ensureLightbox = () => {
    let dlg = document.getElementById("kruthika-lightbox");
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.id = "kruthika-lightbox";
    dlg.className = "lightbox-dialog";
    dlg.setAttribute("aria-label", "Full image preview");
    dlg.innerHTML = `
      <div class="lightbox-shell">
        <button type="button" class="lightbox-close" aria-label="Close full image">×</button>
        <img id="lightbox-img" src="" alt="">
        <div class="lightbox-meta">
          <h3 id="lightbox-title"></h3>
          <p id="lightbox-sub"></p>
        </div>
      </div>
    `;
    document.body.appendChild(dlg);

    const closeBtn = dlg.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
    return dlg;
  };

  document.addEventListener("click", (e) => {
    const frame = e.target.closest(".media-frame.is-image");
    if (frame) {
      const img = frame.querySelector("img");
      if (!img) return;
      const dlg = ensureLightbox();
      dlg.querySelector("#lightbox-img").src = img.currentSrc || img.src;
      dlg.querySelector("#lightbox-img").alt = img.alt || "";
      dlg.querySelector("#lightbox-title").textContent = frame.dataset.title || img.alt || "";
      dlg.querySelector("#lightbox-sub").textContent = frame.dataset.subtitle || "";
      dlg.showModal();
      return;
    }

    const certImg = e.target.closest(".cert-frame-inner img, .branch-thumb-btn img");
    if (certImg) {
      const card = certImg.closest(".cert-frame-inner");
      const titleEl = card ? card.querySelector(".cert-frame-caption h3") : null;
      const descEl = card ? card.querySelector(".cert-frame-caption p") : null;
      const dlg = ensureLightbox();
      dlg.querySelector("#lightbox-img").src = certImg.currentSrc || certImg.src;
      dlg.querySelector("#lightbox-img").alt = certImg.alt || "";
      dlg.querySelector("#lightbox-title").textContent = titleEl ? titleEl.textContent : (certImg.alt || "");
      dlg.querySelector("#lightbox-sub").textContent = descEl ? descEl.textContent.trim() : "";
      dlg.showModal();
    }
  });

  window.createGalleryCardHTML = function (media) {
    const srcUrl = encodeURI(media.src);
    const escAttr = (s) => (s || "").replace(/"/g, "&quot;");
    const isVideo = media.type === "video";
    const mediaEl = isVideo
      ? `<video controls playsinline preload="metadata"><source src="${srcUrl}" type="video/mp4">Your browser does not support video playback.</video>`
      : `<img src="${srcUrl}" alt="${escAttr(media.title)}" loading="lazy"><span class="media-zoom-hint">Click for full view</span>`;
    return `
      <article class="media-card reveal">
        <div class="media-frame ${isVideo ? "is-video" : "is-image"}" ${!isVideo ? `role="button" tabindex="0" data-title="${escAttr(media.title)}" data-subtitle="${escAttr(media.subtitle)}" aria-label="View full image: ${escAttr(media.title)}"` : ""}>
          ${mediaEl}
        </div>
        <div class="media-caption">
          <span class="tag-pill">${isVideo ? "Service Video" : "Client Look"} • ${media.category}</span>
          <h3>${media.title}</h3>
          <p>${media.subtitle}</p>
        </div>
      </article>
    `;
  };

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const frame = e.target.closest(".media-frame.is-image");
    if (!frame) return;
    e.preventDefault();
    frame.click();
  });

  // 8. Interactive Appointment Booking Form Handler
  window.initBookingForm = function (formId, confirmId) {
    const form = document.getElementById(formId);
    const confirmBox = document.getElementById(confirmId);
    if (!form) return;

    const catSelect = form.querySelector("[name='category']");
    const serviceSelect = form.querySelector("[name='service']");
    const branchSelect = form.querySelector("[name='branch']");

    if (branchSelect && branchSelect.options.length <= 1) {
      branchSelect.innerHTML = data.branches.map(b => `<option value="${b.name}" data-id="${b.id}">${b.name}</option>`).join("");
      const urlBranch = new URLSearchParams(window.location.search).get("branch");
      if (urlBranch) {
        const matchB = Array.from(branchSelect.options).find(o => o.dataset.id === urlBranch || o.value.toLowerCase().includes(urlBranch.toLowerCase()));
        if (matchB) matchB.selected = true;
      }
    }

    const populateServices = (selectedCatId, preselectedService) => {
      if (!serviceSelect) return;
      if (selectedCatId === "all") {
        serviceSelect.innerHTML = data.categories.map(c => `
          <optgroup label="${c.title} (${c.items.length})">
            ${c.items.map(s => `<option value="${s.name}">${s.name}</option>`).join("")}
          </optgroup>
        `).join("");
      } else {
        const cat = data.categories.find(c => c.id === selectedCatId) || data.categories[0];
        serviceSelect.innerHTML = cat.items.map(s => `<option value="${s.name}">${s.name}</option>`).join("");
      }
      if (preselectedService) {
        const match = Array.from(serviceSelect.options).find(o => o.value.toLowerCase().includes(preselectedService.toLowerCase()));
        if (match) match.selected = true;
      }
    };

    if (catSelect) {
      const totalServices = data.categories.reduce((acc, c) => acc + c.items.length, 0);
      catSelect.innerHTML = `<option value="all">All Categories (${totalServices} Services)</option>` +
        data.categories.map(c => `<option value="${c.id}">${c.title} (${c.items.length})</option>`).join("");
      const params = new URLSearchParams(window.location.search);
      const urlCat = params.get("cat");
      const urlService = params.get("service");
      if (urlCat && data.categories.some(c => c.id === urlCat)) {
        catSelect.value = urlCat;
      } else {
        catSelect.value = "all";
      }
      populateServices(catSelect.value, urlService);
      catSelect.addEventListener("change", () => populateServices(catSelect.value));
    }

    const dateInput = form.querySelector("[name='date']");
    if (dateInput && !dateInput.value) {
      const today = new Date();
      dateInput.min = today.toISOString().split("T")[0];
      today.setDate(today.getDate() + 1);
      dateInput.value = today.toISOString().split("T")[0];
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = (fd.get("name") || "").toString().trim();
      const phone = (fd.get("phone") || "").toString().trim();
      const branch = (fd.get("branch") || "").toString();
      const service = (fd.get("service") || "").toString();
      const date = (fd.get("date") || "").toString();
      const time = (fd.get("time") || "").toString();
      const notes = (fd.get("notes") || "").toString().trim();

      if (!name || !phone) return;

      const msg = [
        `✨ *New Appointment Request — Kruthika Makeup Studio & Salon*`,
        `👤 *Client:* ${name}`,
        `📞 *Phone:* ${phone}`,
        `📍 *Branch:* ${branch}`,
        `💄 *Service:* ${service}`,
        `📅 *Preferred Date & Time:* ${date} at ${time}`,
        notes ? `📝 *Notes:* ${notes}` : ""
      ].filter(Boolean).join("\n");

      const esc = (s) => s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
      const waUrl = `https://wa.me/${data.brand.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      if (confirmBox) {
        confirmBox.innerHTML = `
          <div>Thank you, <strong>${esc(name)}</strong>! Your appointment request for <strong>${esc(service)}</strong> at <strong>${esc(branch)}</strong> (${esc(date)} • ${esc(time)}) is ready.</div>
          <div style="margin-top:0.65rem;">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Confirm on WhatsApp Now →</a>
          </div>
        `;
        confirmBox.classList.add("show");
      }
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  };

  // 9. Shared Category Detail Page Renderer (Category Tabs Up Top -> Search -> Background Image Menu)
  window.renderCategoryPage = function (catId) {
    const mount = document.getElementById("category-page-root");
    if (!mount) return;
    const cat = data.categories.find(c => c.id === catId) || data.categories[0];
    const others = data.categories.filter(c => c.id !== cat.id);
    const totalCount = data.categories.reduce((acc, c) => acc + c.items.length, 0);

    mount.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <a href="index.html" class="breadcrumb">← Back to Home</a>
          <div class="section-header" style="margin-bottom:1.4rem;">
            <span class="eyebrow">${cat.badge}</span>
            <h1 class="hero-title" style="font-size:clamp(2.2rem, 4.5vw, 3.6rem);">
              ${cat.title} <span class="accent-serif">Menu</span>
            </h1>
            <p class="section-sub">${cat.tagline}</p>
          </div>

          <div class="menu-tabs" role="navigation" aria-label="Menu Categories">
            <a href="menu.html" class="menu-tab">All Services (${totalCount})</a>
            ${data.categories.map(c => `
              <a href="${c.page}" class="menu-tab ${c.id === cat.id ? "active" : ""}">${c.title} (${c.items.length})</a>
            `).join("")}
          </div>

          <div class="menu-search-wrap">
            <label for="cat-search" style="position:absolute; width:1px; height:1px; overflow:hidden;">Search ${cat.title} services</label>
            <input id="cat-search" class="menu-search-input" type="search" placeholder="Search ${cat.title} services (name, price, tag)...">
          </div>

          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.75rem;">
            ${cat.highlights.map((h, i) => `
              <div class="trust-chip">
                <span style="color:var(--rose-berry); font-weight:800;">0${i + 1}</span>
                <span>${h}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section-pad menu-bg-section">
        <div class="menu-bg-media" aria-hidden="true">
          <div class="menu-bg-sticky">
            <img src="${cat.heroImage}" alt="">
          </div>
        </div>
        <div class="menu-bg-scrim" aria-hidden="true"></div>
        <div class="container menu-bg-content">
          <div class="menu-section-banner">
            <div>
              <span class="tag-pill">${cat.items.length} Treatments • From ${cat.startingPrice}</span>
              <h2 class="font-serif" style="margin:0.35rem 0 0; font-size:clamp(1.6rem, 3vw, 2.2rem);">${cat.title} Service List</h2>
            </div>
            <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
              <a href="booking.html?cat=${encodeURIComponent(cat.id)}" class="btn btn-primary btn-sm">Book ${cat.title} →</a>
              <a href="menu.html" class="btn btn-outline btn-sm">Full Menu</a>
            </div>
          </div>
          <div class="services-grid" id="cat-services-grid"></div>
        </div>
      </section>

      <section class="section-pad" style="background:linear-gradient(180deg, var(--bg-ivory) 0%, var(--bg-blush) 100%);">
        <div class="container">
          <div class="section-header reveal">
            <span class="eyebrow">Continue Exploring</span>
            <h2 class="section-title">Other <span class="accent-serif">Artistry Sections</span></h2>
          </div>
          <div class="shapes-grid">
            ${others.slice(0, 3).map(o => `
              <a href="${o.page}" class="shape-card reveal">
                <div class="shape-frame-wrap" style="width:190px;">
                  <div class="shape-aura ${o.auraClass}" aria-hidden="true"></div>
                  <div class="shape-frame ${o.shapeClass}">
                    <img src="${o.image}" alt="${o.title}" loading="lazy">
                  </div>
                </div>
                <span class="shape-badge">${o.badge}</span>
                <h3 class="shape-title">${o.title}</h3>
                <p class="shape-kn">${o.knTitle}</p>
                <span class="shape-cta">Open ${o.title} Page →</span>
              </a>
            `).join("")}
          </div>
        </div>
      </section>
    `;

    const gridEl = document.getElementById("cat-services-grid");
    const searchEl = document.getElementById("cat-search");

    const renderList = (queryText = "") => {
      const q = queryText.trim().toLowerCase();
      const filtered = cat.items.filter(item => {
        if (!q) return true;
        return `${item.name} ${item.kn} ${item.desc} ${item.tag} ${item.price}`.toLowerCase().includes(q);
      });
      gridEl.innerHTML = filtered.length
        ? filtered.map(item => window.createServiceCardHTML(item, cat.id)).join("")
        : `<div style="grid-column:1/-1; text-align:center; padding:2.5rem; background:rgba(255,255,255,0.92); border-radius:22px; border:1px solid var(--border-soft);">
             <h3 class="font-serif" style="margin:0 0 0.4rem;">No matching services</h3>
             <p style="margin:0; color:var(--ink-secondary);">Try another keyword or clear the search box.</p>
           </div>`;
      window.kruthikaObserveReveals();
    };

    if (searchEl) {
      searchEl.addEventListener("input", (e) => renderList(e.target.value));
    }
    renderList();
  };
})();
