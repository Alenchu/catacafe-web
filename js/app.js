/* ==========================================================================
   Cata Café by Miuriel — App Logic (ES / EN)
   Zero dependencies · Reads data/site.json & data/menu.json
   ========================================================================== */

(function () {
  "use strict";

  const lang = document.documentElement.lang.startsWith("en") ? "en" : "es";
  const basePath = document.body.dataset.base || "./";

  const i18n = {
    es: {
      all: "Todos",
      vegano: "Vegano",
      keto: "Keto",
      "sin-azucar": "Sin Azúcar",
      "sin-tacc": "Sin TACC (terceros)",
      rotativo: "Rotativos / Temporada",
      featured: "Favorito",
      newBadge: "Nuevo",
      rotatingBadge: "Rotativo",
      emptyFilter: "No hay productos en esta categoría con el filtro seleccionado. Probá ver «Todos» o cambiá de pestaña.",
      pricesHiddenNote: "Consultá los precios actualizados en barra o por WhatsApp.",
      loadingError: "No pudimos cargar la carta en este momento. Recargá la página o escribinos por WhatsApp.",
      wifiLine: (hFree, hExt, minAmount) =>
        `WiFi para clientes con voucher en barra: ${hFree} hora libre y ${hExt} horas a partir de un consumo de $ ${formatNumber(minAmount)}.`
    },
    en: {
      all: "All",
      vegano: "Vegan",
      keto: "Keto",
      "sin-azucar": "Sugar-Free",
      "sin-tacc": "Gluten-Free (3rd party)",
      rotativo: "Seasonal / Rotating",
      featured: "House Pick",
      newBadge: "New",
      rotatingBadge: "Seasonal",
      emptyFilter: "No items match this filter in the current tab. Try selecting \"All\" or switching tabs.",
      pricesHiddenNote: "Ask at the bar or via WhatsApp for current prices.",
      loadingError: "We couldn't load the menu right now. Please refresh the page or message us on WhatsApp.",
      wifiLine: (hFree, hExt, minAmount) =>
        `Customer WiFi via bar voucher: ${hFree} hour free, or ${hExt} hours with a minimum spend of ARS $ ${formatNumber(minAmount)}.`
    }
  }[lang];

  function formatNumber(n) {
    return Number(n).toLocaleString("es-AR");
  }

  /* ---------- Mobile Menu Toggle ---------- */
  function initMobileNav() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const drawer = document.querySelector("[data-mobile-nav]");
    if (!toggle || !drawer) return;

    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    toggle.addEventListener("click", () => {
      const open = !drawer.classList.contains("is-open");
      drawer.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });

    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* ---------- FAQ Accordion ---------- */
  function initFaq() {
    document.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("is-open");
        document.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
          openItem.classList.remove("is-open");
          openItem.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ---------- Reduced Motion for Video ---------- */
  function initVideoMotion() {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq.matches) return;
    document.querySelectorAll("video[autoplay]").forEach((v) => {
      v.removeAttribute("autoplay");
      v.pause();
    });
  }

  /* ---------- Sync Dynamic Business Settings (site.json) ---------- */
  async function syncSiteData() {
    try {
      const res = await fetch(`${basePath}data/site.json`, { cache: "no-cache" });
      if (!res.ok) return;
      const site = await res.json();

      // Optional special announcement banner
      if (site.avisoEspecial && site.avisoEspecial.activo) {
        const text = lang === "en" ? site.avisoEspecial.en : site.avisoEspecial.es;
        if (text) {
          const banner = document.createElement("div");
          banner.className = "site-notice";
          banner.textContent = text;
          const header = document.querySelector(".site-header");
          if (header) header.insertAdjacentElement("beforebegin", banner);
        }
      }

      // Sync hours table
      const hoursBody = document.querySelector("[data-hours-body]");
      if (hoursBody && Array.isArray(site.horarios)) {
        hoursBody.innerHTML = site.horarios
          .map((h) => `<tr><td>${lang === "en" ? h.dias_en : h.dias_es}</td><td>${h.horas}</td></tr>`)
          .join("");
      }

      // Sync holiday note
      const holidayEl = document.querySelector("[data-holiday-note]");
      if (holidayEl && site.feriados) {
        holidayEl.textContent = lang === "en" ? site.feriados.en : site.feriados.es;
      }

      // Sync WiFi threshold
      if (site.wifi) {
        const wifiText = i18n.wifiLine(site.wifi.horasLibres, site.wifi.horasExtendidas, site.wifi.consumoMinimo4h);
        document.querySelectorAll("[data-wifi-text]").forEach((el) => {
          el.textContent = wifiText;
        });
      }
    } catch (err) {
      // Static HTML fallback remains intact
    }
  }

  /* ---------- Render Digital Menu (menu.json) ---------- */
  async function initDigitalMenu() {
    const mount = document.querySelector("[data-menu-mount]");
    const tabsEl = document.querySelector("[data-menu-tabs]");
    const filtersEl = document.querySelector("[data-menu-filters]");
    if (!mount || !tabsEl || !filtersEl) return;

    try {
      const res = await fetch(`${basePath}data/menu.json`, { cache: "no-cache" });
      if (!res.ok) throw new Error("Failed to fetch menu.json");
      const data = await res.json();

      const showPrices = data.mostrarPrecios !== false;
      const currency = data.moneda || "$";

      // Hidden prices note (if mostrarPrecios is set to false)
      const hiddenNotice = document.querySelector("[data-prices-hidden-note]");
      if (hiddenNotice) {
        hiddenNotice.hidden = showPrices;
        hiddenNotice.textContent = i18n.pricesHiddenNote;
      }

      const state = {
        activeCategory: data.categorias[0].id,
        activeFilter: "all"
      };

      // Support deep linking via URL hash (#cafeteria, #pasteleria, #salados, #combos)
      const hashId = window.location.hash.replace("#", "").trim();
      if (hashId && data.categorias.some((c) => c.id === hashId)) {
        state.activeCategory = hashId;
      }

      // Render category tabs
      function renderTabs() {
        tabsEl.innerHTML = data.categorias
          .map((cat) => {
            const label = lang === "en" ? cat.nombre_en : cat.nombre_es;
            const active = cat.id === state.activeCategory;
            return `<button type="button" class="menu-tab${active ? " is-active" : ""}" role="tab" aria-selected="${active}" data-cat="${cat.id}">${label}</button>`;
          })
          .join("");

        tabsEl.querySelectorAll(".menu-tab").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.activeCategory = btn.dataset.cat;
            history.replaceState(null, "", `#${state.activeCategory}`);
            renderTabs();
            renderContent();
            const bar = document.querySelector(".menu-sticky-bar");
            if (bar) {
              const y = bar.getBoundingClientRect().top + window.scrollY - 76;
              if (window.scrollY > y) window.scrollTo({ top: y, behavior: "smooth" });
            }
          });
        });
      }

      // Render dietary / rotating filters
      const filterDefs = ["all", "vegano", "keto", "sin-azucar", "sin-tacc", "rotativo"];
      function renderFilters() {
        filtersEl.innerHTML = filterDefs
          .map((fid) => {
            const active = fid === state.activeFilter;
            return `<button type="button" class="filter-pill${active ? " is-active" : ""}" aria-pressed="${active}" data-filter="${fid}">${i18n[fid]}</button>`;
          })
          .join("");

        filtersEl.querySelectorAll(".filter-pill").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.activeFilter = btn.dataset.filter;
            renderFilters();
            renderContent();
          });
        });
      }

      function matchesFilter(item) {
        if (state.activeFilter === "all") return true;
        if (state.activeFilter === "rotativo") return Boolean(item.rotativo);
        return Array.isArray(item.tags) && item.tags.includes(state.activeFilter);
      }

      function renderBadges(item) {
        const badges = [];
        if (item.destacado) badges.push(`<span class="badge badge--navy">★ ${i18n.featured}</span>`);
        if (item.nuevo) badges.push(`<span class="badge badge--navy">${i18n.newBadge}</span>`);
        if (item.rotativo) badges.push(`<span class="badge badge--green">${i18n.rotatingBadge}</span>`);
        if (Array.isArray(item.tags)) {
          item.tags.forEach((t) => {
            if (i18n[t]) badges.push(`<span class="badge">${i18n[t]}</span>`);
          });
        }
        return badges.length ? `<div class="menu-badges">${badges.join("")}</div>` : "";
      }

      function renderContent() {
        const category = data.categorias.find((c) => c.id === state.activeCategory);
        if (!category) return;

        const sectionsHtml = category.subcategorias
          .map((sub) => {
            const items = sub.items.filter(matchesFilter);
            if (!items.length) return "";
            const title = lang === "en" ? sub.titulo_en : sub.titulo_es;
            const note = lang === "en" ? sub.nota_en : sub.nota_es;

            const itemsHtml = items
              .map((item) => {
                const name = lang === "en" ? item.nombre_en : item.nombre_es;
                const desc = lang === "en" ? item.desc_en : item.desc_es;
                const priceHtml = showPrices
                  ? `<span class="menu-item-price">${currency} ${formatNumber(item.precio)}</span>`
                  : "";
                return `
                  <article class="menu-item">
                    <div class="menu-item-top">
                      <h3 class="menu-item-name">${name}</h3>
                      ${priceHtml}
                    </div>
                    ${desc ? `<p class="menu-item-desc">${desc}</p>` : ""}
                    ${renderBadges(item)}
                  </article>
                `;
              })
              .join("");

            return `
              <section class="menu-subcat">
                <div class="menu-subcat-head">
                  <h2>${title}</h2>
                  ${note ? `<p class="menu-subcat-note">${note}</p>` : ""}
                </div>
                <div class="menu-items-grid">${itemsHtml}</div>
              </section>
            `;
          })
          .filter(Boolean)
          .join("");

        mount.innerHTML = sectionsHtml || `<div class="menu-empty">${i18n.emptyFilter}</div>`;
      }

      renderTabs();
      renderFilters();
      renderContent();

      window.addEventListener("hashchange", () => {
        const id = window.location.hash.replace("#", "").trim();
        if (id && data.categorias.some((c) => c.id === id)) {
          state.activeCategory = id;
          renderTabs();
          renderContent();
        }
      });
    } catch (err) {
      mount.innerHTML = `<div class="menu-empty">${i18n.loadingError}</div>`;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
    initFaq();
    initVideoMotion();
    syncSiteData();
    initDigitalMenu();
  });
})();
