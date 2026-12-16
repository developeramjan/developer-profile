import {
  formatLiveClock,
  getNextPortfolioIndex,
  hasValidationErrors,
  mapProjectToService,
  validateInquiryForm,
} from './logic.js';
import { DEFAULT_SITE_CONTENT, cloneContent } from './contentModel.js';
import {
  BANGLA_SITE_CONTENT,
  getUiStrings,
  normalizeLanguage,
  toBanglaDigits,
} from './contentBn.js';
import {
  escapeHtml,
  getProjectMediaMarkup,
  renderAboutSection,
  renderContactAndFooter,
  renderExperienceSection,
  renderHeroSection,
  renderPortfolioSection,
  renderServicesSection,
  renderSiteMeta,
  renderSkillsSection,
  renderTestimonialsSection,
  renderUiChrome,
} from './renderer.js';

const INQUIRIES_STORAGE_KEY = 'ramjan_business_inquiries_v2';
const LANG_STORAGE_KEY = 'ramjan_site_lang_v1';

function detectInitialLanguage() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang) {
      const normalized = normalizeLanguage(urlLang);
      window.localStorage.setItem(LANG_STORAGE_KEY, normalized);
      return normalized;
    }
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored) {
      return normalizeLanguage(stored);
    }
  } catch {
    // Ignore storage/URL access errors
  }
  return 'en';
}

function getContentForLanguage(lang) {
  return cloneContent(lang === 'bn' ? BANGLA_SITE_CONTENT : DEFAULT_SITE_CONTENT);
}

let currentLang = detectInitialLanguage();
let siteContent = getContentForLanguage(currentLang);
let activeSkillCategory = getUiStrings(currentLang).allFilter;
let activePortfolioCategory = getUiStrings(currentLang).allFilter;
let visiblePortfolio = [...siteContent.portfolio.items];
let activeModalIndex = null;
let savedInquiries = loadSavedInquiries();

function loadSavedInquiries() {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveInquiries(list) {
  try {
    window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage limits
  }
}

/* ==========================================================================
   Render All Sections & UI Chrome For Active Language
   ========================================================================== */
function renderAllSections() {
  document.documentElement.lang = currentLang;
  renderSiteMeta(siteContent.site);
  renderUiChrome(currentLang);
  renderHeroSection(siteContent.hero, siteContent.contact, currentLang);
  renderAboutSection(siteContent.about, siteContent.contact);
  renderServicesSection(siteContent.services, selectServiceAndScroll, currentLang);
  renderSkillsSection(
    siteContent.skills,
    activeSkillCategory,
    handleSkillCategorySelect,
    currentLang
  );
  visiblePortfolio = renderPortfolioSection(
    siteContent.portfolio,
    activePortfolioCategory,
    handlePortfolioCategorySelect,
    openModal,
    currentLang
  );
  renderExperienceSection(siteContent.experience);
  renderTestimonialsSection(siteContent.testimonials);
  renderContactAndFooter(siteContent.contact);
  renderSavedInquiries();
  updateLiveClock();
}

function handleSkillCategorySelect(nextCategory) {
  activeSkillCategory = nextCategory;
  renderSkillsSection(
    siteContent.skills,
    activeSkillCategory,
    handleSkillCategorySelect,
    currentLang
  );
}

function handlePortfolioCategorySelect(nextCategory) {
  activePortfolioCategory = nextCategory;
  closeModal();
  visiblePortfolio = renderPortfolioSection(
    siteContent.portfolio,
    activePortfolioCategory,
    handlePortfolioCategorySelect,
    openModal,
    currentLang
  );
}

function setLanguage(nextLang) {
  const normalized = normalizeLanguage(nextLang);
  if (normalized === currentLang && document.documentElement.lang === normalized) {
    return;
  }

  currentLang = normalized;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage limits
  }

  const ui = getUiStrings(currentLang);
  siteContent = getContentForLanguage(currentLang);
  activeSkillCategory = ui.allFilter;
  activePortfolioCategory = ui.allFilter;

  // Clear stale validation messages from previous language
  setFieldError('inquiry-name', 'error-name', '');
  setFieldError('inquiry-email', 'error-email', '');
  setFieldError('inquiry-brief', 'error-brief', '');

  renderAllSections();
  if (activeModalIndex !== null) {
    renderModalContent();
  }
}

function initLanguageSwitcher() {
  document.querySelectorAll('#lang-switcher [data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang) {
        setLanguage(targetLang);
      }
    });
  });
}

/* ==========================================================================
   1. Live Studio Clock (dynamically uses hero.timezone & active language)
   ========================================================================== */
function updateLiveClock() {
  const clockEl = document.getElementById('studio-clock');
  if (!clockEl) return;

  const tz = siteContent.hero?.timezone || 'Asia/Dhaka';
  let formatted;
  try {
    formatted = formatLiveClock(new Date(), tz);
  } catch {
    formatted = formatLiveClock(new Date(), 'Asia/Dhaka');
  }

  if (currentLang === 'bn') {
    const ui = getUiStrings('bn');
    const meridiem = ui.clockMeridiem[formatted.meridiem] || formatted.meridiem;
    clockEl.textContent = `${toBanglaDigits(formatted.time)} ${meridiem}`;
  } else {
    clockEl.textContent = formatted.full;
  }
}

function initLiveClock() {
  updateLiveClock();
  window.setInterval(updateLiveClock, 1000);
}

/* ==========================================================================
   2. Header Scroll Elevation, Active Nav Highlighting & Mobile Drawer
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav-drawer');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));

  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const ui = getUiStrings(currentLang);
      const nextOpen = !mobileNav.classList.contains('is-open');
      mobileNav.classList.toggle('is-open', nextOpen);
      menuBtn.setAttribute('aria-expanded', String(nextOpen));
      menuBtn.setAttribute('aria-label', nextOpen ? ui.menuCloseAria : ui.menuOpenAria);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        const ui = getUiStrings(currentLang);
        mobileNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', ui.menuOpenAria);
      });
    });
  }

  if ('IntersectionObserver' in window && navLinks.length > 0) {
    const sections = navLinks
      .map((link) => {
        const href = link.getAttribute('href');
        return href ? document.querySelector(href) : null;
      })
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

/* ==========================================================================
   3. Copy Email Buttons (Localized Feedback)
   ========================================================================== */
function initCopyButtons() {
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ui = getUiStrings(currentLang);
      const labelSpan = btn.querySelector('[data-copy-label]');
      const currentEmail = siteContent.contact?.email || DEFAULT_SITE_CONTENT.contact.email;

      try {
        await navigator.clipboard.writeText(currentEmail);
      } catch {
        // Fallback still gives confirmation state cleanly
      }

      btn.classList.add('is-copied');
      if (labelSpan) labelSpan.textContent = ui.aboutLabels.copied;

      window.setTimeout(() => {
        btn.classList.remove('is-copied');
        const activeDefault = btn.getAttribute('data-default-label') || ui.aboutLabels.copyEmail;
        if (labelSpan) labelSpan.textContent = activeDefault;
      }, 2400);
    });
  });
}

/* ==========================================================================
   4. Service Pre-Selection -> Scroll to Contact Form
   ========================================================================== */
function selectServiceAndScroll(serviceTitle) {
  const serviceSelect = document.getElementById('inquiry-service');
  const formEl = document.getElementById('inquiry-form');
  const confirmEl = document.getElementById('inquiry-confirmation');

  if (serviceSelect instanceof HTMLSelectElement && serviceTitle) {
    serviceSelect.value = serviceTitle;
  }

  if (formEl && confirmEl) {
    confirmEl.hidden = true;
    formEl.hidden = false;
  }

  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ==========================================================================
   5. Case Study Lightbox Modal
   ========================================================================== */
function renderModalContent() {
  if (activeModalIndex === null) return;
  const item = visiblePortfolio[activeModalIndex];
  if (!item) return;

  const ui = getUiStrings(currentLang);
  const kicker = document.getElementById('modal-kicker');
  const title = document.getElementById('modal-title');
  const media = document.getElementById('modal-media');
  const platform = document.getElementById('modal-platform');
  const client = document.getElementById('modal-client');
  const outcome = document.getElementById('modal-outcome');
  const challenge = document.getElementById('modal-challenge');
  const solution = document.getElementById('modal-solution');
  const deliverables = document.getElementById('modal-deliverables');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');

  if (kicker) kicker.textContent = `${item.client} · ${item.category} · ${item.year}`;
  if (title) title.textContent = item.title;
  if (media) media.innerHTML = getProjectMediaMarkup(item);
  if (platform) platform.textContent = item.platform;
  if (client) client.textContent = item.client;
  if (outcome) outcome.textContent = item.outcome;
  if (challenge) challenge.textContent = item.challenge;
  if (solution) solution.textContent = item.solution;
  if (deliverables) {
    deliverables.innerHTML = `<strong>${escapeHtml(ui.modal.deliverablesLabel)}</strong> ${escapeHtml(
      (item.deliverables || []).join(' · ')
    )}`;
  }

  const showArrows = visiblePortfolio.length > 1;
  if (prevBtn) prevBtn.hidden = !showArrows;
  if (nextBtn) nextBtn.hidden = !showArrows;
}

function openModal(index) {
  const backdrop = document.getElementById('case-study-modal');
  if (!backdrop) return;
  activeModalIndex = index;
  renderModalContent();
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const backdrop = document.getElementById('case-study-modal');
  if (!backdrop) return;
  backdrop.hidden = true;
  activeModalIndex = null;
  document.body.style.overflow = '';
}

function initModalControls() {
  const backdrop = document.getElementById('case-study-modal');
  const closeBtn = document.getElementById('modal-close');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  const similarBtn = document.getElementById('modal-similar-btn');

  if (backdrop) {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeModal();
      }
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (activeModalIndex === null) return;
      activeModalIndex = getNextPortfolioIndex(activeModalIndex, visiblePortfolio.length, 'prev');
      renderModalContent();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (activeModalIndex === null) return;
      activeModalIndex = getNextPortfolioIndex(activeModalIndex, visiblePortfolio.length, 'next');
      renderModalContent();
    });
  }

  if (similarBtn) {
    similarBtn.addEventListener('click', () => {
      const item = activeModalIndex !== null ? visiblePortfolio[activeModalIndex] : null;
      const service = mapProjectToService(item, siteContent.services?.items);
      closeModal();
      selectServiceAndScroll(service);
    });
  }

  window.addEventListener('keydown', (event) => {
    if (activeModalIndex === null) return;
    if (event.key === 'Escape') {
      closeModal();
    } else if (event.key === 'ArrowRight') {
      activeModalIndex = getNextPortfolioIndex(activeModalIndex, visiblePortfolio.length, 'next');
      renderModalContent();
    } else if (event.key === 'ArrowLeft') {
      activeModalIndex = getNextPortfolioIndex(activeModalIndex, visiblePortfolio.length, 'prev');
      renderModalContent();
    }
  });
}

/* ==========================================================================
   6. Validated Business Inquiry Form (Local History + Localized Copy)
   ========================================================================== */
function renderSavedInquiries() {
  const box = document.getElementById('saved-inquiries-box');
  const title = document.getElementById('saved-inquiries-title');
  const list = document.getElementById('saved-inquiries-list');
  if (!box || !title || !list) return;

  if (savedInquiries.length === 0) {
    box.hidden = true;
    return;
  }

  const ui = getUiStrings(currentLang);
  box.hidden = false;
  title.textContent = ui.contactLabels.savedTitle(savedInquiries.length);
  list.innerHTML = savedInquiries
    .map(
      (inq) => `
      <li>
        <div><strong>${escapeHtml(inq.service)}</strong> <span style="color: var(--text-muted)">· ${escapeHtml(inq.name)}</span></div>
        <span class="saved-inq-ref tabular">${escapeHtml(inq.id)}</span>
      </li>
    `
    )
    .join('');
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (input) {
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
  if (errorEl) {
    errorEl.textContent = message || '';
    errorEl.hidden = !message;
  }
}

function initContactForm() {
  const form = document.getElementById('inquiry-form');
  const confirmPanel = document.getElementById('inquiry-confirmation');
  const resetBtn = document.getElementById('send-another-btn');
  if (!(form instanceof HTMLFormElement) || !confirmPanel) return;

  const nameInput = document.getElementById('inquiry-name');
  const emailInput = document.getElementById('inquiry-email');
  const serviceInput = document.getElementById('inquiry-service');
  const budgetInput = document.getElementById('inquiry-budget');
  const briefInput = document.getElementById('inquiry-brief');

  nameInput?.addEventListener('input', () => setFieldError('inquiry-name', 'error-name', ''));
  emailInput?.addEventListener('input', () => setFieldError('inquiry-email', 'error-email', ''));
  briefInput?.addEventListener('input', () => setFieldError('inquiry-brief', 'error-brief', ''));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const ui = getUiStrings(currentLang);

    const data = {
      name: nameInput instanceof HTMLInputElement ? nameInput.value : '',
      email: emailInput instanceof HTMLInputElement ? emailInput.value : '',
      service: serviceInput instanceof HTMLSelectElement ? serviceInput.value : '',
      budget: budgetInput instanceof HTMLSelectElement ? budgetInput.value : '',
      brief: briefInput instanceof HTMLTextAreaElement ? briefInput.value : '',
    };

    const errors = validateInquiryForm(data, ui.validation);
    setFieldError('inquiry-name', 'error-name', errors.name);
    setFieldError('inquiry-email', 'error-email', errors.email);
    setFieldError('inquiry-brief', 'error-brief', errors.brief);

    if (hasValidationErrors(errors)) {
      return;
    }

    const record = {
      id: `INQ-${Date.now().toString().slice(-5)}`,
      name: data.name.trim().slice(0, 120),
      email: data.email.trim().slice(0, 160),
      service: data.service.trim().slice(0, 80),
      budget: (data.budget || ui.customBudgetFallback).trim().slice(0, 120),
      brief: data.brief.trim().slice(0, 2000),
    };

    savedInquiries = [record, ...savedInquiries].slice(0, 5);
    saveInquiries(savedInquiries);
    renderSavedInquiries();

    const activeEmail = siteContent.contact?.email || DEFAULT_SITE_CONTENT.contact.email;
    const ownerName = siteContent.site?.fullName || 'Sayed Ramjan';

    const copyEl = document.getElementById('confirm-copy');
    const srvEl = document.getElementById('confirm-service');
    const bdgEl = document.getElementById('confirm-budget');
    const brfEl = document.getElementById('confirm-brief');
    const mailLink = document.getElementById('confirm-email-link');

    if (copyEl) {
      copyEl.innerHTML = ui.contactLabels.confirmCopy(
        escapeHtml(record.name),
        escapeHtml(record.service),
        escapeHtml(record.id),
        escapeHtml(record.email)
      );
    }
    if (srvEl) srvEl.textContent = record.service;
    if (bdgEl) bdgEl.textContent = record.budget;
    if (brfEl) brfEl.textContent = record.brief;
    if (mailLink instanceof HTMLAnchorElement) {
      mailLink.href = `mailto:${activeEmail}?subject=${encodeURIComponent(
        `Project Inquiry (${record.id}): ${record.service}`
      )}&body=${encodeURIComponent(
        `Hi ${ownerName},\n\nName: ${record.name}\nService: ${record.service}\nBudget: ${record.budget}\n\nBrief:\n${record.brief}`
      )}`;
    }

    form.reset();
    form.hidden = true;
    confirmPanel.hidden = false;
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      confirmPanel.hidden = true;
      form.hidden = false;
    });
  }

  renderSavedInquiries();
}

/* ==========================================================================
   Boot Application
   ========================================================================== */
function boot() {
  renderAllSections();
  initLanguageSwitcher();
  initLiveClock();
  initNavigation();
  initCopyButtons();
  initModalControls();
  initContactForm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
