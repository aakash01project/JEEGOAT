/**
 * JEEGOAT Chemistry — Focused Slider Engine
 * All videos, Shorts, Instagram Reels, and testimonials run in
 * smooth horizontal right-to-left sliding carousels (NO tabs, NO grid walls).
 */
(function () {
  "use strict";

  const DATA = window.JEEGOAT_DATA;
  if (!DATA) return;

  const esc = (s) =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const ytThumb = (id) => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
  const ytWatch = (id) => `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  const ytEmbed = (id) =>
    `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;

  // ── Navbar scroll & mobile toggle ──
  const header = document.getElementById("siteHeader");
  const hamburger = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a, .nav-cta-mobile").forEach((el) =>
      el.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      })
    );
  }

  // ── Tuitions Dropdown (works on click/tap & closes on outside click) ──
  document.querySelectorAll(".nav-dropdown").forEach((dd) => {
    const btn = dd.querySelector(".nav-drop-btn");
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dd.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });
  document.addEventListener("click", () => {
    document.querySelectorAll(".nav-dropdown.open").forEach((dd) => {
      dd.classList.remove("open");
      dd.querySelector(".nav-drop-btn")?.setAttribute("aria-expanded", "false");
    });
  });

  // ── Milestones Count-Up ──
  const milestonesGrid = document.getElementById("milestonesGrid");
  if (milestonesGrid) {
    milestonesGrid.innerHTML = DATA.milestones
      .map(
        (m) => `
      <div>
        <div class="milestone-val">
          <span class="count-num" data-target="${m.target}">0</span><span class="suffix">${esc(m.suffix)}</span>
        </div>
        <div class="milestone-label">${esc(m.label)}</div>
      </div>`
      )
      .join("");

    let done = false;
    const runCount = () => {
      if (done) return;
      done = true;
      milestonesGrid.querySelectorAll(".count-num").forEach((el) => {
        const target = Number(el.dataset.target);
        const start = performance.now();
        const dur = 1100;
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target).toLocaleString("en-IN");
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target.toLocaleString("en-IN");
        };
        requestAnimationFrame(tick);
      });
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            runCount();
            obs.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      obs.observe(milestonesGrid);
    } else {
      runCount();
    }
  }

  // ── 1. YouTube Videos Slider ──
  const ytSlider = document.getElementById("youtubeSlider");
  if (ytSlider) {
    ytSlider.innerHTML = DATA.youtubeVideos
      .map(
        (v) => `
      <article class="video-card" data-play-yt="${esc(v.id)}" data-yt-title="${esc(v.title)}" role="button" tabindex="0">
        <div class="yt-thumb-wrap">
          <img src="${ytThumb(v.id)}" alt="${esc(v.title)}" loading="lazy" />
          <button type="button" class="yt-play-btn" aria-label="Play ${esc(v.title)}">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 20 12 8 19 8 5"/></svg>
          </button>
        </div>
        <div class="video-card-body">
          <h3>${esc(v.title)}</h3>
        </div>
      </article>`
      )
      .join("");
  }

  // ── 2. YouTube Shorts Slider ──
  const shortsSlider = document.getElementById("shortsSlider");
  if (shortsSlider) {
    shortsSlider.innerHTML = DATA.youtubeShorts
      .map(
        (s) => `
      <article class="short-card" data-play-yt="${esc(s.id)}" data-yt-title="${esc(s.title)}" role="button" tabindex="0">
        <img src="${ytThumb(s.id)}" alt="${esc(s.title)}" loading="lazy" />
        <div class="short-overlay">
          <span class="short-play" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 20 12 8 19 8 5"/></svg>
          </span>
          <strong>${esc(s.title)}</strong>
        </div>
      </article>`
      )
      .join("");
  }

  // ── 3. Instagram Reels Slider ──
  const igSlider = document.getElementById("instagramSlider");
  if (igSlider) {
    igSlider.innerHTML = DATA.instagramReels
      .map(
        (r) => `
      <article class="ig-card">
        <div class="ig-embed-box">
          <iframe
            src="https://www.instagram.com/reel/${encodeURIComponent(r.code)}/embed/"
            title="Instagram Reel"
            loading="lazy"
            allow="encrypted-media; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <div class="ig-card-foot">
          <span>${esc(r.label)}</span>
          <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Open Reel ↗</a>
        </div>
      </article>`
      )
      .join("");
  }

  // ── 4. Video Testimonials Slider ──
  const vtSlider = document.getElementById("videoTestSlider");
  if (vtSlider) {
    vtSlider.innerHTML = DATA.videoTestimonials
      .map(
        (v) => `
      <article class="video-card" data-play-yt="${esc(v.youtubeId)}" data-yt-title="${esc(v.name)} — ${esc(v.achievement)}" role="button" tabindex="0">
        <div class="yt-thumb-wrap">
          <img src="${ytThumb(v.youtubeId)}" alt="${esc(v.name)}" loading="lazy" />
          <button type="button" class="yt-play-btn" aria-label="Play ${esc(v.name)} testimonial">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 20 12 8 19 8 5"/></svg>
          </button>
        </div>
        <div class="video-card-body">
          <h3>${esc(v.name)}</h3>
          <span class="vt-sub">${esc(v.achievement)}</span>
        </div>
      </article>`
      )
      .join("");
  }

  // ── 5. Written Reviews Slider ──
  const reviewSlider = document.getElementById("reviewSlider");
  if (reviewSlider) {
    reviewSlider.innerHTML = DATA.writtenTestimonials
      .map(
        (t) => `
      <article class="t-card">
        <div>
          <div class="stars" aria-label="${t.rating} stars">${"★".repeat(t.rating)}</div>
          <p>“${esc(t.quote)}”</p>
        </div>
        <strong>${esc(t.name)}</strong>
      </article>`
      )
      .join("");
  }

  // ── Horizontal Right-to-Left Auto-Slide + Manual Arrows + Drag ──
  const setupHorizontalSliders = () => {
    document.querySelectorAll("[data-slide-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const track = document.getElementById(btn.dataset.slideTarget);
        const viewport = track?.closest(".rtl-viewport");
        if (!viewport) return;
        const step = Math.min(viewport.clientWidth * 0.8, 380);
        if (btn.dataset.dir === "next") {
          const atEnd = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 8;
          viewport.scrollTo({
            left: atEnd ? 0 : viewport.scrollLeft + step,
            behavior: "smooth",
          });
        } else {
          const atStart = viewport.scrollLeft <= 8;
          viewport.scrollTo({
            left: atStart ? viewport.scrollWidth : viewport.scrollLeft - step,
            behavior: "smooth",
          });
        }
      });
    });

    // Smooth auto right-to-left glide on hover-pausable tracks
    document.querySelectorAll(".rtl-viewport").forEach((vp) => {
      let paused = false;
      let isDragging = false;
      let startX = 0;
      let startLeft = 0;

      vp.addEventListener("mouseenter", () => (paused = true));
      vp.addEventListener("mouseleave", () => {
        paused = false;
        isDragging = false;
      });
      vp.addEventListener("touchstart", () => (paused = true), { passive: true });
      vp.addEventListener("touchend", () => setTimeout(() => (paused = false), 2200), { passive: true });

      vp.addEventListener("mousedown", (e) => {
        if (e.target.closest("iframe, button, a")) return;
        isDragging = true;
        startX = e.pageX;
        startLeft = vp.scrollLeft;
      });
      window.addEventListener("mouseup", () => (isDragging = false));
      vp.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        e.preventDefault();
        vp.scrollLeft = startLeft - (e.pageX - startX);
      });

      // Gentle right-to-left continuous step every 4s for YouTube / Reviews / Videos (skip Instagram iframes so videos play undisturbed)
      if (vp.dataset.autoSlide !== "instagramSlider") {
        setInterval(() => {
          if (paused || document.hidden) return;
          const max = vp.scrollWidth - vp.clientWidth;
          if (max <= 8) return;
          const nextLeft = vp.scrollLeft + 340;
          vp.scrollTo({ left: nextLeft >= max - 8 ? 0 : nextLeft, behavior: "smooth" });
        }, 4200);
      }
    });
  };

  setupHorizontalSliders();

  // ── Footer Contact ──
  const footerContact = document.getElementById("footerContact");
  if (footerContact) {
    footerContact.innerHTML = `
      <li>${esc(DATA.brand.location)}</li>
      <li>${esc(DATA.brand.phoneDisplay)}</li>
      <li>${esc(DATA.brand.email)}</li>
    `;
  }
  const yearNow = document.getElementById("yearNow");
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());

  // ── FAQs (Inside Modal) ──
  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.innerHTML = DATA.faqs
      .map(
        (f, i) => `
      <div class="faq-item${i === 0 ? " open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${i === 0}">
          <span>${esc(f.q)}</span>
          <span>${i === 0 ? "−" : "+"}</span>
        </button>
        <div class="faq-a">${esc(f.a)}</div>
      </div>`
      )
      .join("");

    faqList.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
        btn.lastElementChild.textContent = open ? "−" : "+";
      });
    });
  }

  // ── Modals (Video, Demo, FAQ) ──
  const videoModal = document.getElementById("videoModal");
  const modalVideoFrame = document.getElementById("modalVideoFrame");
  const modalVideoTitle = document.getElementById("modalVideoTitle");
  const modalVideoExternal = document.getElementById("modalVideoExternal");

  const closeModal = (el) => {
    if (!el) return;
    el.hidden = true;
    document.body.style.overflow = "";
    if (el === videoModal && modalVideoFrame) modalVideoFrame.innerHTML = "";
  };

  document.addEventListener("click", (e) => {
    const playEl = e.target.closest("[data-play-yt]");
    if (playEl) {
      e.preventDefault();
      modalVideoFrame.innerHTML = `<iframe src="${ytEmbed(playEl.dataset.playYt)}" title="${esc(playEl.dataset.ytTitle || "")}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      modalVideoTitle.textContent = playEl.dataset.ytTitle || "";
      modalVideoExternal.href = ytWatch(playEl.dataset.playYt);
      videoModal.hidden = false;
      document.body.style.overflow = "hidden";
      return;
    }

    const demoBtn = e.target.closest("[data-open-demo]");
    if (demoBtn) {
      e.preventDefault();
      const prog = demoBtn.dataset.program;
      const sel = document.getElementById("modalProgramSelect");
      if (prog && sel) sel.value = prog;
      document.getElementById("demoModal").hidden = false;
      document.body.style.overflow = "hidden";
      return;
    }

    if (e.target.closest("[data-open-faq]")) {
      e.preventDefault();
      document.getElementById("faqModal").hidden = false;
      document.body.style.overflow = "hidden";
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      closeModal(document.getElementById(closeBtn.dataset.closeModal));
      return;
    }

    if (e.target.classList.contains("modal-backdrop")) closeModal(e.target);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop:not([hidden])").forEach(closeModal);
    }
  });

  // ── Demo Form Handler ──
  const form = document.getElementById("modalDemoForm");
  const status = document.getElementById("modalFormStatus");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const phone = String(fd.get("phone") || "").trim();
      const exam = String(fd.get("exam") || "");
      const grade = String(fd.get("grade") || "");
      const program = String(fd.get("program") || "");
      const waNum = DATA.brand.whatsappNumber.replace(/\D/g, "");
      const hasWa = waNum.length >= 10 && !DATA.brand.whatsappNumber.includes("X");

      if (hasWa) {
        const msg = encodeURIComponent(
          `Hi Ravi Sir, Free Demo request for JEEGOAT Chemistry.\nName: ${name}\nPhone: ${phone}\nExam: ${exam}\nClass: ${grade}\nProgram: ${program}`
        );
        status.textContent = "Opening WhatsApp…";
        window.open(`https://wa.me/${waNum}?text=${msg}`, "_blank", "noopener,noreferrer");
      } else {
        status.textContent = `Thanks, ${name}! Request received for ${exam} (${grade}).`;
      }
      form.reset();
    });
  }
})();
