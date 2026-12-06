/* ==========================================================================
   Hollins Barber Shop — Interactive Behavior (TypeScript)
   7545 Williamson Rd, Roanoke, VA 24019 · (540) 366-9574
   ========================================================================== */

type HoursWindow = [number, number] | null;

// Verified GBP Hours (America/New_York):
// Mon: Closed | Tue–Fri: 8 AM – 5 PM | Sat: 8 AM – 12 PM | Sun: Closed
const HOURS_SCHEDULE: Record<number, HoursWindow> = {
  0: null, // Sunday: Closed
  1: null, // Monday: Closed
  2: [8 * 60, 17 * 60], // Tuesday: 8:00 AM – 5:00 PM
  3: [8 * 60, 17 * 60], // Wednesday: 8:00 AM – 5:00 PM
  4: [8 * 60, 17 * 60], // Thursday: 8:00 AM – 5:00 PM
  5: [8 * 60, 17 * 60], // Friday: 8:00 AM – 5:00 PM
  6: [8 * 60, 12 * 60], // Saturday: 8:00 AM – 12:00 PM
};

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

export function initSite(): void {
  function formatMinutes(totalMins: number): string {
    const h24 = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function getRoanokeClock(): { day: number; mins: number } {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);

      const map: Record<string, string> = {};
      parts.forEach((p) => {
        map[p.type] = p.value;
      });
      const dayLookup: Record<string, number> = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
      };
      const day = dayLookup[map.weekday] ?? now.getDay();
      const hour = Number(map.hour) % 24;
      const minute = Number(map.minute);
      return { day, mins: hour * 60 + minute };
    } catch {
      const now = new Date();
      return { day: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
  }

  function findNextOpenLabel(currentDay: number): string {
    for (let offset = 1; offset <= 7; offset++) {
      const nextDay = (currentDay + offset) % 7;
      const window = HOURS_SCHEDULE[nextDay];
      if (window) {
        const dayPrefix = offset === 1 ? "Tomorrow" : DAY_NAMES[nextDay];
        return `Closed · Opens ${dayPrefix} ${formatMinutes(window[0])}`;
      }
    }
    return "Tue–Fri 8 AM–5 PM · Sat 8–12";
  }

  function updateOpenStatus(): void {
    const { day, mins } = getRoanokeClock();
    const todayWindow = HOURS_SCHEDULE[day];

    let isOpen = false;
    let label = "";

    if (todayWindow && mins >= todayWindow[0] && mins < todayWindow[1]) {
      isOpen = true;
      label = `Open Now · Closes ${formatMinutes(todayWindow[1])}`;
    } else if (todayWindow && mins < todayWindow[0]) {
      isOpen = false;
      label = `Closed · Opens Today ${formatMinutes(todayWindow[0])}`;
    } else {
      isOpen = false;
      label = findNextOpenLabel(day);
    }

    document.querySelectorAll(".js-open-status").forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
      const txt = pill.querySelector(".js-status-text");
      if (txt) txt.textContent = label;
    });

    document.querySelectorAll<HTMLElement>("#hours-list .hours-row").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === day);
    });
  }

  // Sticky Header elevation
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 30);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  const navToggle = document.getElementById("nav-toggle");

  function setDrawerOpen(open: boolean): void {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  navToggle?.addEventListener("click", () => {
    setDrawerOpen(!drawer?.classList.contains("is-open"));
  });

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  // Service Category Filtering
  const serviceTabs = document.querySelectorAll<HTMLButtonElement>("[data-service-filter]");
  const serviceCards = document.querySelectorAll<HTMLElement>("#services-grid .service-card");

  serviceTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.serviceFilter ?? "all";
      serviceTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      serviceCards.forEach((card) => {
        const cat = card.dataset.category || "";
        const show = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Gallery Filtering & Keyboard Lightbox
  const galleryFilters = document.querySelectorAll<HTMLButtonElement>("[data-gallery-filter]");
  const galleryItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#gallery-grid .gallery-item")
  );

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter ?? "all";
      galleryFilters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lightbox-caption");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeGalleryIndex = 0;

  function visibleGalleryItems(): HTMLButtonElement[] {
    return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
  }

  function renderLightbox(index: number): void {
    const items = visibleGalleryItems();
    if (!items.length || !lbImg || !lbCaption) return;
    activeGalleryIndex = (index + items.length) % items.length;
    const item = items[activeGalleryIndex];
    lbImg.src = item.dataset.full || "";
    lbImg.alt = item.querySelector("img")?.alt || "";
    lbCaption.textContent = item.dataset.caption || "";
    if (lbCounter) {
      lbCounter.textContent = `${activeGalleryIndex + 1} / ${items.length}`;
    }
  }

  function openLightbox(item: HTMLButtonElement): void {
    const items = visibleGalleryItems();
    const idx = items.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox(): void {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  // Walk-In Planner & Quick Call Modal
  const modal = document.getElementById("walkin-modal");
  const plannerForm = document.getElementById("walkin-form") as HTMLFormElement | null;
  const formView = document.getElementById("walkin-form-view");
  const summaryView = document.getElementById("walkin-summary-view");
  const summaryBox = document.getElementById("walkin-summary-details");
  const ticketNumberEl = document.getElementById("walkin-ticket-num");
  const resetBtn = document.getElementById("walkin-reset-btn");
  const serviceSelect = document.getElementById("wi-service") as HTMLSelectElement | null;

  function openWalkInModal(preselectedService?: string): void {
    if (!modal) return;
    if (preselectedService && serviceSelect) {
      serviceSelect.value = preselectedService;
    }
    if (formView && summaryView) {
      formView.hidden = false;
      summaryView.hidden = true;
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeWalkInModal(): void {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll<HTMLElement>(".js-open-walkin").forEach((btn) => {
    btn.addEventListener("click", () => openWalkInModal(btn.dataset.service));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeWalkInModal);
  });

  resetBtn?.addEventListener("click", () => {
    if (formView && summaryView) {
      formView.hidden = false;
      summaryView.hidden = true;
    }
  });

  plannerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(plannerForm);
    const service = String(data.get("service") || "Classic Barber Cut ($20 Cash)");
    const barber = String(data.get("barber") || "First Open Chair");
    const day = String(data.get("day") || "Tuesday – Friday (8 AM – 5 PM)");
    const notes = String(data.get("notes") || "").trim();

    if (ticketNumberEl) {
      const num = 24 + (Math.floor(Date.now() / 1000) % 52);
      ticketNumberEl.textContent = `#${num}`;
    }

    if (summaryBox) {
      summaryBox.innerHTML = "";
      const rows: [string, string][] = [
        ["Cut / Service", service],
        ["Chair Preference", barber],
        ["Planned Window", day],
        ["Payment Reminder", "Cash Only ($20 classic cut + optional tip)"],
      ];
      if (notes) {
        rows.push(["Style Note", notes]);
      }
      rows.forEach(([label, val]) => {
        const rowDiv = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        rowDiv.appendChild(strong);
        rowDiv.appendChild(document.createTextNode(val));
        summaryBox.appendChild(rowDiv);
      });
    }

    if (formView && summaryView) {
      formView.hidden = true;
      summaryView.hidden = false;
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (modal?.classList.contains("is-open")) closeWalkInModal();
      else if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Copyright Year & Live Status
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);
}
