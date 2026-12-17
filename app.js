/**
 * ============================================================================
 * BREAKPOINT HACKATHON — REACTIVE DOM RENDERER & INTERACTIONS
 * ============================================================================
 * Reads window.HACKATHON_CONFIG (from config.js) and populates the entire
 * one-page website cleanly without any framework or build step.
 */

(() => {
  const cfg = window.HACKATHON_CONFIG;
  if (!cfg) return;

  // ── Icon & Placeholder SVGs ───────────────────────────────────────────────
  const TRACK_ICONS = {
    brain: `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9.5 4.5a3 3 0 0 0-5 2.2A3.2 3.2 0 0 0 3 9.5a3.3 3.3 0 0 0 1.5 2.8A3.2 3.2 0 0 0 6 17a3 3 0 0 0 3.5 2.5V4.5Z"/>
        <path d="M14.5 4.5a3 3 0 0 1 5 2.2A3.2 3.2 0 0 1 21 9.5a3.3 3.3 0 0 1-1.5 2.8A3.2 3.2 0 0 1 18 17a3 3 0 0 1-3.5 2.5V4.5Z"/>
        <path d="M9.5 9h-2M14.5 9h2M9.5 14h-1.5M14.5 14h1.5"/>
      </svg>`,
    shield: `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>`,
    leaf: `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M19 4C11 4 5 9.5 5 16.5A4.5 4.5 0 0 0 9.5 21C16.5 21 20 14.5 19 4Z"/>
        <path d="M5 20c3-4 7-7.5 11-10"/>
      </svg>`,
    sparkles: `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/>
        <path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"/>
      </svg>`,
    code: `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>
      </svg>`
  };

  const SOCIAL_ICONS = {
    instagram: `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>`,
    linkedin: `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>`,
    github: `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>
      </svg>`,
    x: `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 4l16 16M20 4L4 20"/>
      </svg>`
  };

  const TROPHY_ICON = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 21h8M12 17v4"/>
      <path d="M7 4h10v6a5 5 0 0 1-10 0V4Z"/>
      <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>
    </svg>`;

  function buildGalleryPlaceholderSvg(theme, idx) {
    const palettes = {
      keynote: ["#6674F4", "#98A3FF"],
      sprint: ["#5564EE", "#7E8BFF"],
      mentor: ["#6D7AF5", "#B0B9FF"],
      design: ["#5E6DF2", "#8E99FF"],
      demo: ["#6674F4", "#C2C9FF"],
      podium: ["#7683FA", "#A7B1FF"]
    };
    const [c1, c2] = palettes[theme] || palettes.keynote;
    const offset = (idx % 3) * 18;

    return `
      <svg class="gallery-placeholder" viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="gp${idx}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}" stop-opacity="0.26"/>
            <stop offset="100%" stop-color="${c2}" stop-opacity="0.06"/>
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="#0E1126"/>
        <rect width="400" height="250" fill="url(#gp${idx})"/>
        <g opacity="0.22" stroke="#FFFFFF" stroke-width="1">
          <line x1="0" y1="50" x2="400" y2="50"/>
          <line x1="0" y1="100" x2="400" y2="100"/>
          <line x1="0" y1="150" x2="400" y2="150"/>
          <line x1="0" y1="200" x2="400" y2="200"/>
          <line x1="80" y1="0" x2="80" y2="250"/>
          <line x1="160" y1="0" x2="160" y2="250"/>
          <line x1="240" y1="0" x2="240" y2="250"/>
          <line x1="320" y1="0" x2="320" y2="250"/>
        </g>
        <rect x="${58 + offset}" y="54" width="244" height="142" rx="14" fill="#131735" stroke="${c1}" stroke-opacity="0.55" stroke-width="1.5"/>
        <circle cx="${82 + offset}" cy="76" r="5" fill="${c1}"/>
        <circle cx="${98 + offset}" cy="76" r="5" fill="${c2}" fill-opacity="0.7"/>
        <rect x="${80 + offset}" y="102" width="118" height="10" rx="5" fill="${c2}" fill-opacity="0.7"/>
        <rect x="${80 + offset}" y="124" width="186" height="8" rx="4" fill="#FFFFFF" fill-opacity="0.25"/>
        <rect x="${80 + offset}" y="142" width="144" height="8" rx="4" fill="#FFFFFF" fill-opacity="0.16"/>
        <rect x="${80 + offset}" y="164" width="82" height="16" rx="8" fill="${c1}"/>
        <circle cx="322" cy="186" r="28" fill="${c1}" fill-opacity="0.22" stroke="${c2}" stroke-opacity="0.6"/>
        <path d="M314 186l6 6 11-12" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  }

  // ── Helper ────────────────────────────────────────────────────────────────
  const byId = (id) => document.getElementById(id);

  function setText(id, value) {
    const el = byId(id);
    if (el && value !== undefined) el.textContent = value;
  }

  // ── Populate Document & Hero ──────────────────────────────────────────────
  document.title = `${cfg.eventName} — ${cfg.organizer} Hackathon`;
  setText("navBrandText", cfg.eventName);
  setText("heroDateVenue", `${cfg.date} • ${cfg.venue}`);
  setText("heroWordmark", cfg.eventName);
  setText("taglineLine1", cfg.taglineLine1);
  setText("taglineLine2", cfg.taglineLine2);
  setText("heroRegisterBtn", `Register Now - ₹${cfg.fee}/team`);
  setText("mobileRegisterBtn", `Register Now - ₹${cfg.fee}/team`);

  // Navigation Links (Desktop + Mobile)
  const navLinksEl = byId("navLinks");
  const mobileNavLinksEl = byId("mobileNavLinks");

  cfg.navLinks.forEach((link, idx) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = link.href;
    a.textContent = link.label;
    a.className = `pill-nav__link${idx === 0 ? " is-active" : ""}`;
    li.appendChild(a);
    navLinksEl.appendChild(li);

    const mLi = document.createElement("li");
    const mA = document.createElement("a");
    mA.href = link.href;
    mA.textContent = link.label;
    mA.className = "mobile-menu__link";
    mLi.appendChild(mA);
    mobileNavLinksEl.appendChild(mLi);
  });

  // Hero Bullets
  const bulletsEl = byId("heroBullets");
  cfg.heroBullets.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    bulletsEl.appendChild(li);
  });

  // ── Populate Tracks Section ───────────────────────────────────────────────
  setText("tracksEyebrow", cfg.tracksSection.eyebrow);
  setText("tracksTitle", cfg.tracksSection.title);
  setText("tracksSubtitle", cfg.tracksSection.subtitle);

  const tracksGrid = byId("tracksGrid");
  cfg.tracks.forEach((track, i) => {
    const card = document.createElement("article");
    card.className = "track-card reveal";
    card.style.setProperty("--reveal-delay", `${i * 75}ms`);

    const top = document.createElement("div");
    top.className = "track-card__top";

    const iconWrap = document.createElement("div");
    iconWrap.className = "track-card__icon";
    iconWrap.innerHTML = TRACK_ICONS[track.icon] || TRACK_ICONS.code;

    const tag = document.createElement("span");
    tag.className = "track-card__tag";
    tag.textContent = track.tag;

    top.append(iconWrap, tag);

    const title = document.createElement("h3");
    title.className = "track-card__title";
    title.textContent = track.title;

    const desc = document.createElement("p");
    desc.className = "track-card__desc";
    desc.textContent = track.description;

    card.append(top, title, desc);
    tracksGrid.appendChild(card);
  });

  // ── Populate Timeline Section ─────────────────────────────────────────────
  setText("timelineEyebrow", cfg.timelineSection.eyebrow);
  setText("timelineTitle", cfg.timelineSection.title);
  setText("timelineSubtitle", cfg.timelineSection.subtitle);

  const timelineList = byId("timelineList");
  cfg.timeline.forEach((step, i) => {
    const item = document.createElement("article");
    item.className = "timeline-item reveal";
    item.style.setProperty("--reveal-delay", `${i * 70}ms`);

    const meta = document.createElement("div");
    meta.className = "timeline-item__meta";

    const stage = document.createElement("span");
    stage.className = "timeline-item__stage";
    stage.textContent = `${step.phase} • ${step.stage}`;

    const time = document.createElement("span");
    time.className = "timeline-item__time";
    time.textContent = step.time;

    meta.append(stage, time);

    const title = document.createElement("h3");
    title.className = "timeline-item__title";
    title.textContent = step.title;

    const desc = document.createElement("p");
    desc.className = "timeline-item__desc";
    desc.textContent = step.description;

    item.append(meta, title, desc);
    timelineList.appendChild(item);
  });

  // ── Populate Prizes Section ───────────────────────────────────────────────
  setText("prizesEyebrow", cfg.prizesSection.eyebrow);
  setText("prizesTitle", cfg.prizesSection.title);
  setText("prizesSubtitle", cfg.prizesSection.subtitle);

  const prizesGrid = byId("prizesGrid");
  cfg.prizes.forEach((prize, i) => {
    const card = document.createElement("article");
    card.className = `prize-card${prize.featured ? " prize-card--featured" : ""} reveal`;
    card.style.setProperty("--reveal-delay", `${i * 80}ms`);

    if (prize.featured && prize.badge) {
      const badge = document.createElement("span");
      badge.className = "prize-card__badge";
      badge.textContent = prize.badge;
      card.appendChild(badge);
    }

    const header = document.createElement("div");
    header.className = "prize-card__header";

    const rank = document.createElement("span");
    rank.className = "prize-card__rank";
    rank.textContent = `${prize.rank} Place`;

    const trophy = document.createElement("span");
    trophy.className = "prize-card__trophy";
    trophy.innerHTML = TROPHY_ICON;

    header.append(rank, trophy);

    const label = document.createElement("p");
    label.className = "prize-card__label";
    label.textContent = prize.label;

    const amount = document.createElement("div");
    amount.className = "prize-card__amount";
    amount.textContent = prize.amount;

    const perksList = document.createElement("ul");
    perksList.className = "prize-card__perks";
    prize.perks.forEach((perk) => {
      const li = document.createElement("li");
      li.textContent = perk;
      perksList.appendChild(li);
    });

    card.append(header, label, amount, perksList);
    prizesGrid.appendChild(card);
  });

  // ── Populate Gallery Section ──────────────────────────────────────────────
  setText("galleryEyebrow", cfg.gallerySection.eyebrow);
  setText("galleryTitle", cfg.gallerySection.title);
  setText("gallerySubtitle", cfg.gallerySection.subtitle);

  const galleryGrid = byId("galleryGrid");
  cfg.gallery.forEach((item, i) => {
    const card = document.createElement("figure");
    card.className = "gallery-card reveal";
    card.style.setProperty("--reveal-delay", `${i * 60}ms`);

    const media = document.createElement("div");
    media.className = "gallery-card__media";

    if (item.imageUrl) {
      const img = document.createElement("img");
      img.src = item.imageUrl;
      img.alt = item.title;
      img.loading = "lazy";
      media.appendChild(img);
    } else {
      media.innerHTML = buildGalleryPlaceholderSvg(item.theme, i);
    }

    const tag = document.createElement("span");
    tag.className = "gallery-card__tag";
    tag.textContent = item.tag;
    media.appendChild(tag);

    const body = document.createElement("figcaption");
    body.className = "gallery-card__body";

    const title = document.createElement("h3");
    title.className = "gallery-card__title";
    title.textContent = item.title;

    const caption = document.createElement("p");
    caption.className = "gallery-card__caption";
    caption.textContent = item.caption;

    body.append(title, caption);
    card.append(media, body);
    galleryGrid.appendChild(card);
  });

  // ── Populate FAQ Section ──────────────────────────────────────────────────
  setText("faqEyebrow", cfg.faqSection.eyebrow);
  setText("faqTitle", cfg.faqSection.title);
  setText("faqSubtitle", cfg.faqSection.subtitle);

  const faqList = byId("faqList");
  cfg.faqs.forEach((faq, i) => {
    const item = document.createElement("div");
    item.className = `faq-item${i === 0 ? " is-open" : ""} reveal`;
    item.style.setProperty("--reveal-delay", `${i * 55}ms`);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "faq-item__trigger";
    btn.setAttribute("aria-expanded", i === 0 ? "true" : "false");

    const qText = document.createElement("span");
    qText.textContent = faq.question;

    const icon = document.createElement("span");
    icon.className = "faq-item__icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "+";

    btn.append(qText, icon);

    const panel = document.createElement("div");
    panel.className = "faq-item__panel";

    const content = document.createElement("div");
    content.className = "faq-item__content";

    const p = document.createElement("p");
    p.textContent = faq.answer;

    content.appendChild(p);
    panel.appendChild(content);
    item.append(btn, panel);
    faqList.appendChild(item);

    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      item.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });

  // ── Populate Inquiries Section ────────────────────────────────────────────
  if (cfg.inquirySection) {
    setText("inquiryEyebrow", cfg.inquirySection.eyebrow);
    setText("inquiryTitle", cfg.inquirySection.title);
    setText("inquirySubtitle", cfg.inquirySection.subtitle);
  }

  // ── Populate Footer ───────────────────────────────────────────────────────
  setText("footerEventName", cfg.eventName);
  setText("footerDesc", cfg.footer.description);
  setText("footerCopyright", cfg.footer.copyright);

  const socialsEl = byId("footerSocials");
  cfg.footer.socials.forEach((social) => {
    const a = document.createElement("a");
    a.className = "social-link";
    a.href = social.href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", social.name);
    a.innerHTML = SOCIAL_ICONS[social.icon] || SOCIAL_ICONS.x;
    socialsEl.appendChild(a);
  });

  const contactsEl = byId("footerContacts");
  cfg.footer.contacts.forEach((c) => {
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.className = "footer__contact-label";
    label.textContent = c.label;

    const a = document.createElement("a");
    a.href = c.href;
    a.textContent = c.value;

    li.append(label, a);
    contactsEl.appendChild(li);
  });

  const addressEl = byId("footerAddress");
  cfg.footer.addressLines.forEach((line, idx) => {
    addressEl.appendChild(document.createTextNode(line));
    if (idx < cfg.footer.addressLines.length - 1) {
      addressEl.appendChild(document.createElement("br"));
    }
  });

  // ── Mobile Menu Behaviour ─────────────────────────────────────────────────
  const navToggle = byId("navToggle");
  const mobileMenu = byId("mobileMenu");

  function setMobileMenu(open) {
    navToggle.classList.toggle("is-open", open);
    mobileMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.setAttribute("aria-hidden", String(!open));
  }

  navToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("is-open");
    setMobileMenu(!isOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((anchor) => {
    anchor.addEventListener("click", () => setMobileMenu(false));
  });

  document.addEventListener("click", (e) => {
    if (
      mobileMenu.classList.contains("is-open") &&
      !mobileMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      setMobileMenu(false);
    }
  });

  // ── Supabase Data API Helper ──────────────────────────────────────────────
  async function insertIntoSupabase(table, payload) {
    const sb = cfg.supabase;
    if (!sb || !sb.url || !sb.publishableKey) {
      throw new Error("Supabase configuration is missing in config.js.");
    }

    const endpoint = `${sb.url.replace(/\/$/, "")}/rest/v1/${table}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: sb.publishableKey,
        Prefer: "return=minimal"
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      let msg = `Request failed (${res.status})`;
      try {
        const errBody = await res.json();
        if (errBody && (errBody.message || errBody.hint || errBody.details)) {
          msg = errBody.message || errBody.details || errBody.hint;
        }
      } catch (_) {
        // ignore non-JSON body
      }
      throw new Error(msg);
    }
  }

  function showFeedback(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.classList.remove("is-error", "is-success");
    if (type) el.classList.add(`is-${type}`);
  }

  // ── Registration Links, Modal & Form Submission ───────────────────────────
  const registerModal = byId("registerModal");
  const modalCloseBtn = byId("modalCloseBtn");
  const modalCancelBtn = byId("modalCancelBtn");
  const registrationForm = byId("registrationForm");
  const regTrackSelect = byId("regTrack");
  const regFeedback = byId("regFeedback");
  const regSubmitBtn = byId("regSubmitBtn");
  const regSuccessPanel = byId("regSuccessPanel");
  const regSuccessText = byId("regSuccessText");
  const regAnotherBtn = byId("regAnotherBtn");
  const regDoneBtn = byId("regDoneBtn");

  setText("modalTitle", `Register for ${cfg.eventName}`);
  setText("modalEventMeta", `${cfg.eventName} • ${cfg.date}`);
  setText("modalOrganizer", cfg.organizer);
  setText("modalFee", `₹${cfg.fee} / ${cfg.teamSizeLabel}`);
  setText("modalPrize", cfg.prizePool);

  if (regTrackSelect && Array.isArray(cfg.tracks)) {
    const placeholderOpt = document.createElement("option");
    placeholderOpt.value = "";
    placeholderOpt.textContent = "Select a track...";
    regTrackSelect.appendChild(placeholderOpt);

    cfg.tracks.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.title;
      opt.textContent = t.title;
      regTrackSelect.appendChild(opt);
    });
  }

  function setModalOpen(open) {
    registerModal.classList.toggle("is-open", open);
    registerModal.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  function resetRegistrationView() {
    if (registrationForm) {
      registrationForm.reset();
      registrationForm.hidden = false;
    }
    if (regSuccessPanel) regSuccessPanel.hidden = true;
    showFeedback(regFeedback, "", null);
  }

  document.querySelectorAll(".js-register-trigger").forEach((btn) => {
    if (cfg.registrationUrl) {
      btn.href = cfg.registrationUrl;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
    } else {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        setMobileMenu(false);
        setModalOpen(true);
      });
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", () => setModalOpen(false));
  if (modalCancelBtn) modalCancelBtn.addEventListener("click", () => setModalOpen(false));
  if (regDoneBtn) {
    regDoneBtn.addEventListener("click", () => {
      setModalOpen(false);
      resetRegistrationView();
    });
  }
  if (regAnotherBtn) {
    regAnotherBtn.addEventListener("click", () => resetRegistrationView());
  }

  registerModal.addEventListener("click", (e) => {
    if (e.target === registerModal) setModalOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMobileMenu(false);
      setModalOpen(false);
    }
  });

  if (registrationForm) {
    registrationForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      showFeedback(regFeedback, "", null);

      if (!registrationForm.reportValidity()) return;

      const data = Object.fromEntries(new FormData(registrationForm).entries());
      const payload = {
        team_name: (data.team_name || "").trim(),
        track: (data.track || "").trim(),
        college_name: (data.college_name || "").trim(),
        leader_name: (data.leader_name || "").trim(),
        leader_email: (data.leader_email || "").trim(),
        leader_phone: (data.leader_phone || "").trim(),
        member_2_name: (data.member_2_name || "").trim(),
        member_2_email: (data.member_2_email || "").trim(),
        member_3_name: (data.member_3_name || "").trim(),
        member_3_email: (data.member_3_email || "").trim(),
        member_4_name: (data.member_4_name || "").trim(),
        member_4_email: (data.member_4_email || "").trim(),
        project_idea: (data.project_idea || "").trim() || null
      };

      const originalText = regSubmitBtn.textContent;
      regSubmitBtn.disabled = true;
      regSubmitBtn.textContent = "Submitting...";

      try {
        await insertIntoSupabase("team_registrations", payload);
        registrationForm.hidden = true;
        if (regSuccessText) {
          regSuccessText.textContent = `Team "${payload.team_name}" (${payload.track}) has been saved. See you at ${cfg.eventName}!`;
        }
        if (regSuccessPanel) regSuccessPanel.hidden = false;
      } catch (err) {
        showFeedback(regFeedback, `Could not save registration: ${err.message}`, "error");
      } finally {
        regSubmitBtn.disabled = false;
        regSubmitBtn.textContent = originalText;
      }
    });
  }

  // ── Inquiry Form Submission ───────────────────────────────────────────────
  const inquiryForm = byId("inquiryForm");
  const inquiryFeedback = byId("inquiryFeedback");
  const inquirySubmitBtn = byId("inquirySubmitBtn");

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      showFeedback(inquiryFeedback, "", null);

      if (!inquiryForm.reportValidity()) return;

      const data = Object.fromEntries(new FormData(inquiryForm).entries());
      const payload = {
        name: (data.name || "").trim(),
        email: (data.email || "").trim(),
        phone: (data.phone || "").trim() || null,
        subject: (data.subject || "").trim(),
        message: (data.message || "").trim()
      };

      const originalText = inquirySubmitBtn.textContent;
      inquirySubmitBtn.disabled = true;
      inquirySubmitBtn.textContent = "Sending...";

      try {
        await insertIntoSupabase("inquiries", payload);
        inquiryForm.reset();
        showFeedback(inquiryFeedback, "Thanks! Your inquiry has been received and saved.", "success");
      } catch (err) {
        showFeedback(inquiryFeedback, `Could not send inquiry: ${err.message}`, "error");
      } finally {
        inquirySubmitBtn.disabled = false;
        inquirySubmitBtn.textContent = originalText;
      }
    });
  }

  // ── Active Nav Highlight on Scroll ────────────────────────────────────────
  const desktopLinks = Array.from(document.querySelectorAll(".pill-nav__link"));
  const trackedSections = desktopLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          desktopLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    trackedSections.forEach((sec) => navObserver.observe(sec));
  }

  // ── Gentle Fade-In Scroll Reveal ──────────────────────────────────────────
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
