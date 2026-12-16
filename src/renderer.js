import { filterPortfolioItems, filterSkills } from './logic.js';
import { sanitizeUrl } from './contentModel.js';
import { getUiStrings, toBanglaDigits } from './contentBn.js';

export function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const ARROW_RIGHT_SVG =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

const ARROW_UP_RIGHT_SVG =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';

const AWARD_SVG =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></svg>';

const MAIL_SVG =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>';

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value ?? '';
}

function setMetaContent(selector, value) {
  const el = document.querySelector(selector);
  if (el && typeof value === 'string') {
    el.setAttribute('content', value);
  }
}

export function getVectorShowcaseMarkup(visualType) {
  if (visualType === 'mobile-app') {
    return `
      <div class="vector-showcase">
        <svg viewBox="0 0 400 300" role="img" aria-label="Mobile commerce checkout flow architectural wireframe">
          <rect x="34" y="24" width="144" height="252" rx="18" fill="#FFFFFF" stroke="#D0D5DD" stroke-width="1.5" />
          <rect x="84" y="34" width="44" height="4" rx="2" fill="#E4E7EC" />
          <rect x="48" y="52" width="116" height="68" rx="10" fill="#F1F3F6" />
          <rect x="60" y="68" width="54" height="8" rx="3" fill="#0B0F19" />
          <rect x="60" y="84" width="84" height="6" rx="2" fill="#98A2B3" />
          <rect x="60" y="96" width="46" height="12" rx="4" fill="#F59E0B" />
          <rect x="48" y="132" width="54" height="58" rx="8" fill="#F8F9FB" stroke="#E4E7EC" />
          <rect x="110" y="132" width="54" height="58" rx="8" fill="#F8F9FB" stroke="#E4E7EC" />
          <rect x="48" y="202" width="116" height="24" rx="6" fill="#0B0F19" />
          <rect x="78" y="211" width="56" height="6" rx="2" fill="#FFFFFF" />
          <rect x="48" y="236" width="116" height="24" rx="6" fill="#F1F3F6" />
          <rect x="206" y="42" width="160" height="216" rx="18" fill="#0D1017" />
          <rect x="224" y="64" width="76" height="8" rx="3" fill="#FFFFFF" />
          <rect x="224" y="80" width="110" height="5" rx="2" fill="#667085" />
          <rect x="224" y="102" width="124" height="44" rx="8" fill="#151A24" stroke="#273042" />
          <rect x="236" y="114" width="60" height="6" rx="2" fill="#F59E0B" />
          <rect x="236" y="128" width="94" height="5" rx="2" fill="#9AA5B6" />
          <rect x="224" y="158" width="124" height="32" rx="8" fill="#151A24" stroke="#273042" />
          <rect x="236" y="171" width="72" height="6" rx="2" fill="#E4E7EC" />
          <rect x="224" y="204" width="124" height="32" rx="8" fill="#F59E0B" />
          <rect x="256" y="217" width="60" height="6" rx="2" fill="#0B0F19" />
        </svg>
      </div>
    `;
  }

  return `
    <div class="vector-showcase">
      <svg viewBox="0 0 400 300" role="img" aria-label="Search visibility and conversion funnel performance graphic">
        <rect x="20" y="22" width="360" height="256" rx="14" fill="#FFFFFF" stroke="#D0D5DD" stroke-width="1.5" />
        <line x1="20" y1="54" x2="380" y2="54" stroke="#E4E7EC" stroke-width="1" />
        <circle cx="40" cy="38" r="4" fill="#D0D5DD" />
        <circle cx="54" cy="38" r="4" fill="#D0D5DD" />
        <circle cx="68" cy="38" r="4" fill="#D0D5DD" />
        <rect x="92" y="32" width="110" height="12" rx="4" fill="#F1F3F6" />
        <rect x="38" y="72" width="98" height="56" rx="8" fill="#F8F9FB" stroke="#E4E7EC" />
        <rect x="50" y="84" width="42" height="6" rx="2" fill="#98A2B3" />
        <rect x="50" y="100" width="64" height="14" rx="3" fill="#0B0F19" />
        <rect x="150" y="72" width="98" height="56" rx="8" fill="#F8F9FB" stroke="#E4E7EC" />
        <rect x="162" y="84" width="52" height="6" rx="2" fill="#98A2B3" />
        <rect x="162" y="100" width="56" height="14" rx="3" fill="#D97706" />
        <rect x="262" y="72" width="98" height="56" rx="8" fill="#F8F9FB" stroke="#E4E7EC" />
        <rect x="274" y="84" width="48" height="6" rx="2" fill="#98A2B3" />
        <rect x="274" y="100" width="60" height="14" rx="3" fill="#0B0F19" />
        <rect x="38" y="144" width="322" height="114" rx="8" fill="#F8F9FB" stroke="#E4E7EC" />
        <line x1="56" y1="234" x2="342" y2="234" stroke="#E4E7EC" stroke-width="1" />
        <rect x="64" y="206" width="28" height="28" rx="4" fill="#E4E7EC" />
        <rect x="108" y="194" width="28" height="40" rx="4" fill="#E4E7EC" />
        <rect x="152" y="182" width="28" height="52" rx="4" fill="#D0D5DD" />
        <rect x="196" y="168" width="28" height="66" rx="4" fill="#98A2B3" />
        <rect x="240" y="156" width="28" height="78" rx="4" fill="#0B0F19" />
        <rect x="284" y="148" width="28" height="86" rx="4" fill="#F59E0B" />
      </svg>
    </div>
  `;
}

export function getProjectMediaMarkup(item) {
  const safeImg = sanitizeUrl(item?.image ?? '', '');
  if (safeImg) {
    return `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(item.title)} — ${escapeHtml(item.platform)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`;
  }
  return getVectorShowcaseMarkup(item?.visualType || 'seo-growth');
}

export function renderSiteMeta(site) {
  if (!site) return;
  if (site.siteTitle) document.title = site.siteTitle;
  setMetaContent('meta[name="description"]', site.metaDescription);
  setMetaContent('meta[name="author"]', site.metaAuthor);
  setMetaContent('meta[name="keywords"]', site.metaKeywords);
  setMetaContent('meta[property="og:site_name"]', site.metaAuthor);
  setMetaContent('meta[property="og:title"]', site.siteTitle);
  setMetaContent('meta[property="og:description"]', site.metaDescription);
  setMetaContent('meta[name="twitter:creator"]', site.metaAuthor ? `@${site.metaAuthor.replace(/^@/, '')}` : '');

  const safeIcon = sanitizeUrl(site.faviconUrl, '');
  if (safeIcon) {
    setMetaContent('meta[property="og:image"]', safeIcon);
    setMetaContent('meta[name="twitter:image"]', safeIcon);
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon) favicon.setAttribute('href', safeIcon);
  }

  setText('brand-wordmark', site.brandWordmark);
  setText('header-cta-desktop', site.headerCtaLabel);
  setText('mobile-nav-cta-btn', site.headerCtaLabel);
}

export function renderUiChrome(lang = 'en') {
  const ui = getUiStrings(lang);

  document.querySelectorAll('[data-nav-key]').forEach((el) => {
    const key = el.getAttribute('data-nav-key');
    if (key && ui.nav[key]) {
      el.textContent = ui.nav[key];
    }
  });

  document.querySelectorAll('#lang-switcher [data-lang]').forEach((btn) => {
    const btnLang = btn.getAttribute('data-lang');
    const isActive = btnLang === lang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  setText('about-label-email', ui.aboutLabels.email);
  setText('about-label-location', ui.aboutLabels.location);
  setText('about-label-core-stack', ui.aboutLabels.coreStack);
  setText('about-label-availability', ui.aboutLabels.availability);

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    const variant = btn.getAttribute('data-copy-variant');
    const defaultLabel = variant === 'short' ? ui.aboutLabels.copyShort : ui.aboutLabels.copyEmail;
    btn.setAttribute('data-default-label', defaultLabel);
    const labelSpan = btn.querySelector('[data-copy-label]');
    if (labelSpan && !btn.classList.contains('is-copied')) {
      labelSpan.textContent = defaultLabel;
    }
  });

  setText('contact-label-direct-email', ui.contactLabels.directEmail);
  setText('contact-label-upwork', ui.contactLabels.hireUpwork);
  setText('contact-label-location', ui.contactLabels.locationHours);
  setText('contact-label-socials', ui.contactLabels.socialProfiles);

  setText('label-inquiry-name', ui.contactLabels.nameLabel);
  setText('label-inquiry-email', ui.contactLabels.emailLabel);
  setText('label-inquiry-service', ui.contactLabels.serviceLabel);
  setText('label-inquiry-budget', ui.contactLabels.budgetLabel);
  setText('label-inquiry-brief', ui.contactLabels.briefLabel);
  setText('inquiry-submit-label', ui.contactLabels.submitBtn);

  const nameInput = document.getElementById('inquiry-name');
  if (nameInput instanceof HTMLInputElement) nameInput.placeholder = ui.contactLabels.namePlaceholder;
  const emailInput = document.getElementById('inquiry-email');
  if (emailInput instanceof HTMLInputElement) emailInput.placeholder = ui.contactLabels.emailPlaceholder;
  const briefInput = document.getElementById('inquiry-brief');
  if (briefInput instanceof HTMLTextAreaElement) briefInput.placeholder = ui.contactLabels.briefPlaceholder;

  setText('confirm-title', ui.contactLabels.confirmTitle);
  setText('confirm-label-service', ui.contactLabels.confirmService);
  setText('confirm-label-budget', ui.contactLabels.confirmBudget);
  setText('confirm-label-brief', ui.contactLabels.confirmBrief);
  setText('send-another-btn', ui.contactLabels.sendAnotherBtn);
  setText('confirm-email-link', ui.contactLabels.openEmailBtn);

  setText('modal-label-platform', ui.modal.platformLabel);
  setText('modal-label-client', ui.modal.clientLabel);
  setText('modal-label-outcome', ui.modal.outcomeLabel);
  setText('modal-heading-challenge', ui.modal.challengeHeading);
  setText('modal-heading-solution', ui.modal.solutionHeading);
  setText('modal-similar-label', ui.modal.similarBtn);

  const prevBtn = document.getElementById('modal-prev');
  if (prevBtn) prevBtn.setAttribute('aria-label', ui.prevProjectAria);
  const nextBtn = document.getElementById('modal-next');
  if (nextBtn) nextBtn.setAttribute('aria-label', ui.nextProjectAria);
  const closeBtn = document.getElementById('modal-close');
  if (closeBtn) closeBtn.setAttribute('aria-label', ui.closeModalAria);

  const backToTop = document.getElementById('back-to-top-link');
  if (backToTop) backToTop.setAttribute('aria-label', ui.backToTopAria);

  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav-drawer');
  if (menuBtn) {
    const isOpen = mobileNav?.classList.contains('is-open');
    menuBtn.setAttribute('aria-label', isOpen ? ui.menuCloseAria : ui.menuOpenAria);
  }

  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    const yearStr = String(new Date().getFullYear());
    yearEl.textContent = lang === 'bn' ? toBanglaDigits(yearStr) : yearStr;
  }
}

export function renderHeroSection(hero, contact, lang = 'en') {
  if (!hero) return;
  const ui = getUiStrings(lang);
  setText('hero-location', hero.location);
  setText('hero-clock-label', hero.clockLabel);
  setText('hero-clock-tz', hero.timezoneAbbr);

  const heroTitle = document.getElementById('hero-title');
  if (heroTitle) {
    heroTitle.innerHTML = `${escapeHtml(hero.headlinePrefix)} <span class="heading-marker">${escapeHtml(
      hero.headlineHighlight
    )}</span> ${escapeHtml(hero.headlineSuffix)}`;
  }

  setText('hero-lead', hero.lead);
  setText('hero-cta-primary-label', hero.primaryCtaLabel);
  setText('hero-cta-secondary', hero.secondaryCtaLabel);

  const upworkBtn = document.getElementById('hero-cta-upwork');
  const upworkLabel = document.getElementById('hero-cta-upwork-label');
  if (upworkLabel) upworkLabel.textContent = hero.upworkCtaLabel;
  if (upworkBtn instanceof HTMLAnchorElement) {
    const url = sanitizeUrl(contact?.upworkUrl, '');
    upworkBtn.hidden = !url;
    if (url) upworkBtn.href = url;
  }

  const socialBar = document.getElementById('hero-social-bar');
  if (socialBar && contact) {
    const links = [];
    if (contact.linkedinUrl) {
      links.push(
        `<a href="${escapeHtml(sanitizeUrl(contact.linkedinUrl))}" target="_blank" rel="noopener noreferrer" class="social-link">LinkedIn</a>`
      );
    }
    if (contact.facebookUrl) {
      links.push(
        `<a href="${escapeHtml(sanitizeUrl(contact.facebookUrl))}" target="_blank" rel="noopener noreferrer" class="social-link">Facebook</a>`
      );
    }
    if (contact.instagramUrl) {
      links.push(
        `<a href="${escapeHtml(sanitizeUrl(contact.instagramUrl))}" target="_blank" rel="noopener noreferrer" class="social-link">Instagram</a>`
      );
    }
    if (contact.email) {
      links.push(
        `<a href="mailto:${escapeHtml(contact.email)}" class="social-link">${MAIL_SVG}<span>${escapeHtml(
          contact.email
        )}</span></a>`
      );
    }
    socialBar.innerHTML = `<span class="hero-social-label">${escapeHtml(ui.connectLabel)}</span>${links.join('')}`;
  }

  const heroImg = document.getElementById('hero-image');
  if (heroImg instanceof HTMLImageElement) {
    const safeHeroImg = sanitizeUrl(hero.heroImage, '');
    if (safeHeroImg) heroImg.src = safeHeroImg;
    heroImg.alt = hero.heroImageAlt || hero.headlineHighlight || 'Developer workspace';
  }

  setText('hero-caption-title', hero.captionTitle);
  setText('hero-caption-sub', hero.captionSub);
  setText('hero-caption-speed', hero.captionSpeed);
  setText('hero-caption-speed-label', hero.captionSpeedLabel);

  const metricsStrip = document.getElementById('metrics-strip');
  if (metricsStrip && Array.isArray(hero.metrics)) {
    metricsStrip.innerHTML = hero.metrics
      .map(
        (m) => `
        <div class="metric-item">
          <div class="metric-label">${escapeHtml(m.label)}</div>
          <div class="metric-value tabular">${escapeHtml(m.value)}</div>
          <div class="metric-detail">${escapeHtml(m.detail)}</div>
        </div>
      `
      )
      .join('');
  }
}

export function renderAboutSection(about, contact) {
  if (!about) return;
  const portrait = document.getElementById('about-portrait');
  if (portrait instanceof HTMLImageElement) {
    const safePortrait = sanitizeUrl(about.portraitImage, '');
    if (safePortrait) portrait.src = safePortrait;
    portrait.alt = about.portraitAlt || 'Profile portrait';
  }

  setText('about-kicker', about.kicker);
  const titleEl = document.getElementById('about-title');
  if (titleEl) {
    titleEl.innerHTML = `${escapeHtml(about.titlePrefix)} <span class="heading-marker">${escapeHtml(
      about.titleHighlight
    )}</span>${escapeHtml(about.titleSuffix)}`;
  }
  setText('about-desc', about.description);

  const emailLink = document.getElementById('about-email-link');
  if (emailLink instanceof HTMLAnchorElement && contact?.email) {
    emailLink.href = `mailto:${contact.email}`;
    emailLink.textContent = contact.email;
  }

  setText('about-location', about.location);
  setText('about-core-stack', about.coreStack);
  setText('about-availability', about.availability);

  const upworkLink = document.getElementById('about-upwork-link');
  const upworkLabel = document.getElementById('about-upwork-label');
  if (upworkLabel) upworkLabel.textContent = about.upworkLinkLabel;
  if (upworkLink instanceof HTMLAnchorElement) {
    const url = sanitizeUrl(contact?.upworkUrl, '');
    upworkLink.hidden = !url;
    if (url) upworkLink.href = url;
  }

  setText('about-secondary-link', about.secondaryLinkLabel);
}

export function renderServicesSection(services, onRequestService, lang = 'en') {
  if (!services) return;
  const ui = getUiStrings(lang);
  setText('services-kicker', services.kicker);
  const titleEl = document.getElementById('services-title');
  if (titleEl) {
    titleEl.innerHTML = `<span class="heading-marker heading-marker--dark">${escapeHtml(
      services.titleHighlight
    )}</span> ${escapeHtml(services.titleSuffix)}`;
  }
  setText('services-desc', services.description);

  const bento = document.getElementById('services-bento');
  const items = Array.isArray(services.items) ? services.items : [];
  if (bento) {
    bento.innerHTML = items
      .map(
        (srv) => `
        <article class="service-card ${srv.featured ? 'service-card--featured' : ''}">
          <div>
            <div class="service-head">
              <span class="service-num">${escapeHtml(srv.num)}</span>
              <h3 class="service-title">${escapeHtml(srv.title)}</h3>
            </div>
            <p class="service-stack">${escapeHtml(srv.stack)}</p>
            <p class="service-desc">${escapeHtml(srv.description)}</p>
            ${
              Array.isArray(srv.highlights) && srv.highlights.length > 0
                ? `<ul class="service-list">${srv.highlights
                    .map((h) => `<li>${escapeHtml(h)}</li>`)
                    .join('')}</ul>`
                : ''
            }
          </div>
          <button type="button" class="service-cta" data-request-service="${escapeHtml(srv.title)}">
            <span>${escapeHtml(ui.requestServicePrefix)} ${escapeHtml(srv.title)}</span>
            ${ARROW_RIGHT_SVG}
          </button>
        </article>
      `
      )
      .join('');

    bento.querySelectorAll('[data-request-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const serviceName = btn.getAttribute('data-request-service') || '';
        if (onRequestService) onRequestService(serviceName);
      });
    });
  }

  // Keep inquiry form Service Needed select synced with current services
  const serviceSelect = document.getElementById('inquiry-service');
  if (serviceSelect instanceof HTMLSelectElement && items.length > 0) {
    const prevValue = serviceSelect.value;
    serviceSelect.innerHTML = items
      .map((srv) => `<option value="${escapeHtml(srv.title)}">${escapeHtml(srv.title)}</option>`)
      .join('');
    if (items.some((srv) => srv.title === prevValue)) {
      serviceSelect.value = prevValue;
    }
  }
}

export function renderSkillsSection(skills, activeCategory, onSelectCategory, lang = 'en') {
  if (!skills) return;
  const ui = getUiStrings(lang);
  const allLabel = ui.allFilter;

  setText('skills-kicker', skills.kicker);
  const titleEl = document.getElementById('skills-title');
  if (titleEl) {
    titleEl.innerHTML = `<span class="heading-marker">${escapeHtml(
      skills.titleHighlight
    )}</span> ${escapeHtml(skills.titleSuffix)}`;
  }
  setText('skills-desc', skills.description);

  const items = Array.isArray(skills.items) ? skills.items : [];
  const categories = [allLabel, ...Array.from(new Set(items.map((s) => s.category).filter(Boolean)))];
  const resolvedCategory = categories.includes(activeCategory) ? activeCategory : allLabel;

  const filterBar = document.getElementById('skills-filter-bar');
  if (filterBar) {
    filterBar.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === resolvedCategory ? 'is-active' : ''}"
          data-skill-filter="${escapeHtml(cat)}"
          aria-pressed="${cat === resolvedCategory ? 'true' : 'false'}"
        >${escapeHtml(cat)}</button>
      `
      )
      .join('');

    filterBar.querySelectorAll('[data-skill-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-skill-filter') || allLabel;
        if (onSelectCategory) onSelectCategory(cat);
      });
    });
  }

  const container = document.getElementById('skills-grid');
  if (!container) return;

  const list = filterSkills(items, resolvedCategory, allLabel);
  container.innerHTML = list
    .map((skill) => {
      const pctText = lang === 'bn' ? `${toBanglaDigits(skill.level)}%` : `${skill.level}%`;
      return `
      <div class="skill-item">
        <div class="skill-row-head">
          <div>
            <span class="skill-name">${escapeHtml(skill.name)}</span>
            <span class="skill-cat">· ${escapeHtml(skill.category)}</span>
          </div>
          <span class="skill-pct tabular">${pctText}</span>
        </div>
        <div
          class="skill-track"
          role="progressbar"
          aria-label="${escapeHtml(skill.name)} proficiency"
          aria-valuenow="${skill.level}"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div class="skill-fill" style="width: ${skill.level}%"></div>
        </div>
        <p class="skill-note">${escapeHtml(skill.note)}</p>
      </div>
    `;
    })
    .join('');
}

export function renderPortfolioSection(portfolio, activeCategory, onSelectCategory, onOpenProject, lang = 'en') {
  if (!portfolio) return [];
  const ui = getUiStrings(lang);
  const allLabel = ui.allFilter;

  setText('portfolio-kicker', portfolio.kicker);
  const titleEl = document.getElementById('portfolio-title');
  if (titleEl) {
    titleEl.innerHTML = `<span class="heading-marker">${escapeHtml(
      portfolio.titleHighlight
    )}</span> ${escapeHtml(portfolio.titleSuffix)}`;
  }
  setText('portfolio-desc', portfolio.description);

  const items = Array.isArray(portfolio.items) ? portfolio.items : [];
  const categories = [allLabel, ...Array.from(new Set(items.map((p) => p.category).filter(Boolean)))];
  const resolvedCategory = categories.includes(activeCategory) ? activeCategory : allLabel;

  const filterBar = document.getElementById('portfolio-filter-bar');
  if (filterBar) {
    filterBar.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === resolvedCategory ? 'is-active' : ''}"
          data-portfolio-filter="${escapeHtml(cat)}"
          aria-pressed="${cat === resolvedCategory ? 'true' : 'false'}"
        >${escapeHtml(cat)}</button>
      `
      )
      .join('');

    filterBar.querySelectorAll('[data-portfolio-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-portfolio-filter') || allLabel;
        if (onSelectCategory) onSelectCategory(cat);
      });
    });
  }

  const grid = document.getElementById('portfolio-grid');
  const countEl = document.getElementById('portfolio-count');
  const visible = filterPortfolioItems(items, resolvedCategory, allLabel);
  const isAll = resolvedCategory === allLabel;

  if (grid) {
    grid.classList.toggle('is-filtered', !isAll);
    grid.innerHTML = visible
      .map((item, idx) => {
        let spanClass = '';
        if (isAll) {
          if (idx === 0 || idx === 3) spanClass = 'portfolio-card--wide';
          else if (idx === 4 || idx === 5) spanClass = 'portfolio-card--half';
        }

        return `
          <article class="portfolio-card ${spanClass}">
            <button
              type="button"
              class="portfolio-trigger"
              data-open-project="${idx}"
              aria-label="${escapeHtml(ui.viewCaseStudyPrefix)} ${escapeHtml(item.title)}"
            >
              <div class="portfolio-media">
                ${getProjectMediaMarkup(item)}
              </div>
              <div class="portfolio-body">
                <div>
                  <div class="portfolio-meta">
                    <strong>${escapeHtml(item.category)}</strong>
                    <span aria-hidden="true">·</span>
                    <span>${escapeHtml(item.platform)}</span>
                    <span aria-hidden="true">·</span>
                    <span class="tabular">${escapeHtml(item.year)}</span>
                  </div>
                  <div class="portfolio-title-row">
                    <h3 class="portfolio-title">${escapeHtml(item.title)}</h3>
                    <svg class="portfolio-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
                  </div>
                  <p class="portfolio-summary">${escapeHtml(item.summary)}</p>
                </div>
                <div class="portfolio-outcome tabular">
                  ${escapeHtml(ui.portfolioOutcomeLabel)} <span>${escapeHtml(item.outcome)}</span>
                </div>
              </div>
            </button>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-open-project'));
        if (onOpenProject) onOpenProject(idx);
      });
    });
  }

  if (countEl) {
    countEl.textContent = ui.portfolioCount(visible.length);
  }

  return visible;
}

export function renderExperienceSection(experience) {
  if (!experience) return;
  setText('experience-kicker', experience.kicker);
  const titleEl = document.getElementById('experience-title');
  if (titleEl) {
    titleEl.innerHTML = `<span class="heading-marker">${escapeHtml(
      experience.titleHighlight
    )}</span> ${escapeHtml(experience.titleSuffix)}`;
  }
  setText('experience-desc', experience.description);

  const grid = document.getElementById('experience-grid');
  const items = Array.isArray(experience.items) ? experience.items : [];
  if (!grid) return;

  grid.innerHTML = items
    .map((exp) => {
      const safeOrgUrl = sanitizeUrl(exp.url, '');
      const safeCertUrl = sanitizeUrl(exp.certUrl, '');
      const orgHeading = safeOrgUrl
        ? `<a href="${escapeHtml(safeOrgUrl)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(
            exp.organization
          )}</span>${ARROW_UP_RIGHT_SVG}</a>`
        : `<span>${escapeHtml(exp.organization)}</span>`;

      const certCta =
        safeCertUrl && exp.certLabel
          ? `<a href="${escapeHtml(safeCertUrl)}" target="_blank" rel="noopener noreferrer" class="exp-cert-link">${AWARD_SVG}<span>${escapeHtml(
              exp.certLabel
            )}</span>${ARROW_UP_RIGHT_SVG}</a>`
          : '';

      return `
        <article class="exp-card">
          <div>
            <div class="exp-meta">${escapeHtml(exp.meta)}</div>
            <h3 class="exp-org">${orgHeading}</h3>
            <p class="exp-role">${escapeHtml(exp.role)}</p>
            <p class="exp-summary">${escapeHtml(exp.summary)}</p>
            ${
              Array.isArray(exp.highlights) && exp.highlights.length > 0
                ? `<ul class="exp-list">${exp.highlights
                    .map((h) => `<li>${escapeHtml(h)}</li>`)
                    .join('')}</ul>`
                : ''
            }
          </div>
          ${certCta}
        </article>
      `;
    })
    .join('');
}

export function renderTestimonialsSection(testimonials) {
  if (!testimonials) return;
  setText('testimonials-kicker', testimonials.kicker);
  setText('testimonials-title', testimonials.title);
  setText('testimonials-desc', testimonials.description);

  const grid = document.getElementById('testimonials-grid');
  const items = Array.isArray(testimonials.items) ? testimonials.items : [];
  if (!grid) return;

  grid.innerHTML = items
    .map(
      (t) => `
      <figure class="testimonial-card">
        <div>
          <div class="testimonial-project">${escapeHtml(t.project)}</div>
          <blockquote class="testimonial-quote">&ldquo;${escapeHtml(t.quote)}&rdquo;</blockquote>
        </div>
        <figcaption class="testimonial-author">
          <div class="avatar-monogram" aria-hidden="true">${escapeHtml(t.initials)}</div>
          <div>
            <div class="author-name">${escapeHtml(t.authorName)}</div>
            <div class="author-role">${escapeHtml(t.authorRole)}</div>
          </div>
        </figcaption>
      </figure>
    `
    )
    .join('');
}

export function renderContactAndFooter(contact) {
  if (!contact) return;
  setText('contact-kicker', contact.kicker);
  const titleEl = document.getElementById('contact-title');
  if (titleEl) {
    titleEl.innerHTML = `${escapeHtml(contact.titlePrefix)} <span class="heading-marker">${escapeHtml(
      contact.titleHighlight
    )}</span> ${escapeHtml(contact.titleSuffix)}`;
  }
  setText('contact-desc', contact.description);

  const emailEl = document.getElementById('contact-email-link');
  if (emailEl instanceof HTMLAnchorElement && contact.email) {
    emailEl.href = `mailto:${contact.email}`;
    emailEl.textContent = contact.email;
  }

  const upworkEl = document.getElementById('contact-upwork-link');
  const upworkLabel = document.getElementById('contact-upwork-label');
  if (upworkLabel) upworkLabel.textContent = contact.upworkChannelLabel;
  if (upworkEl instanceof HTMLAnchorElement) {
    const url = sanitizeUrl(contact.upworkUrl, '');
    upworkEl.hidden = !url;
    if (url) upworkEl.href = url;
  }

  setText('contact-location-hours', contact.locationHours);

  const socials = [];
  if (contact.linkedinUrl) {
    socials.push(
      `<a href="${escapeHtml(sanitizeUrl(contact.linkedinUrl))}" target="_blank" rel="noopener noreferrer" class="social-link">LinkedIn</a>`
    );
  }
  if (contact.facebookUrl) {
    socials.push(
      `<a href="${escapeHtml(sanitizeUrl(contact.facebookUrl))}" target="_blank" rel="noopener noreferrer" class="social-link">Facebook</a>`
    );
  }
  if (contact.instagramUrl) {
    socials.push(
      `<a href="${escapeHtml(sanitizeUrl(contact.instagramUrl))}" target="_blank" rel="noopener noreferrer" class="social-link">Instagram</a>`
    );
  }

  const contactSocials = document.getElementById('contact-socials');
  if (contactSocials) contactSocials.innerHTML = socials.join('');

  setText('contact-form-title', contact.formTitle);
  setText('contact-form-subtitle', contact.formSubtitle);

  const budgetSelect = document.getElementById('inquiry-budget');
  if (budgetSelect instanceof HTMLSelectElement && Array.isArray(contact.budgetOptions) && contact.budgetOptions.length > 0) {
    const prev = budgetSelect.value;
    budgetSelect.innerHTML = contact.budgetOptions
      .map((opt, idx) => `<option value="${escapeHtml(opt)}" ${idx === 1 ? 'selected' : ''}>${escapeHtml(opt)}</option>`)
      .join('');
    if (contact.budgetOptions.includes(prev)) {
      budgetSelect.value = prev;
    }
  }

  setText('footer-brand', contact.footerBrand);
  setText('footer-tagline', contact.footerTagline);
  setText('footer-copyright-text', contact.copyrightText);

  const footerSocials = document.getElementById('footer-socials');
  if (footerSocials) {
    const fLinks = [];
    if (contact.facebookUrl) {
      fLinks.push(
        `<a href="${escapeHtml(sanitizeUrl(contact.facebookUrl))}" target="_blank" rel="noopener noreferrer">Facebook</a>`
      );
    }
    if (contact.instagramUrl) {
      fLinks.push(
        `<a href="${escapeHtml(sanitizeUrl(contact.instagramUrl))}" target="_blank" rel="noopener noreferrer">Instagram</a>`
      );
    }
    if (contact.linkedinUrl) {
      fLinks.push(
        `<a href="${escapeHtml(sanitizeUrl(contact.linkedinUrl))}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`
      );
    }
    footerSocials.innerHTML = fLinks.join('');
  }
}
