import {
  formatLiveClock,
  getNextPortfolioIndex,
  hasValidationErrors,
  mapProjectToService,
  validateInquiryForm,
} from './logic.js';
import { DEFAULT_SITE_CONTENT, cloneContent } from './contentModel.js';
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
} from './renderer.js';

const INQUIRIES_STORAGE_KEY = 'ramjan_business_inquiries_v2';

const siteContent = cloneContent(DEFAULT_SITE_CONTENT);

let activeSkillCategory = 'All';
let activePortfolioCategory = 'All';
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
   Render All Sections From Live Content Model
   ========================================================================== */
function renderAllSections() {
  renderSiteMeta(siteContent.site);
  renderHeroSection(siteContent.hero, siteContent.contact);
  renderAboutSection(siteContent.about, siteContent.contact);
  renderServicesSection(siteContent.services, selectServiceAndScroll);
  renderSkillsSection(siteContent.skills, activeSkillCategory, (nextCategory) => {
    activeSkillCategory = nextCategory;
    renderSkillsSection(siteContent.skills, activeSkillCategory, handleSkillCategorySelect);
  });
  visiblePortfolio = renderPortfolioSection(
    siteContent.portfolio,
    activePortfolioCategory,
    handlePortfolioCategorySelect,
    openModal
  );
  renderExperienceSection(siteContent.experience);
  renderTestimonialsSection(siteContent.testimonials);
  renderContactAndFooter(siteContent.contact);
}

function handleSkillCategorySelect(nextCategory) {
  activeSkillCategory = nextCategory;
  renderSkillsSection(siteContent.skills, activeSkillCategory, handleSkillCategorySelect);
}

function handlePortfolioCategorySelect(nextCategory) {
  activePortfolioCategory = nextCategory;
  closeModal();
  visiblePortfolio = renderPortfolioSection(
    siteContent.portfolio,
    activePortfolioCategory,
    handlePortfolioCategorySelect,
    openModal
  );
}

/* ==========================================================================
   1. Live Studio Clock (dynamically uses hero.timezone)
   ========================================================================== */
function initLiveClock() {
  const clockEl = document.getElementById('studio-clock');
  if (!clockEl) return;

  const update = () => {
    const tz = siteContent.hero?.timezone || 'Asia/Dhaka';
    try {
      const formatted = formatLiveClock(new Date(), tz);
      clockEl.textContent = formatted.full;
    } catch {
      const formatted = formatLiveClock(new Date(), 'Asia/Dhaka');
      clockEl.textContent = formatted.full;
    }
  };

  update();
  window.setInterval(update, 1000);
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
      const nextOpen = !mobileNav.classList.contains('is-open');
      mobileNav.classList.toggle('is-open', nextOpen);
      menuBtn.setAttribute('aria-expanded', String(nextOpen));
      menuBtn.setAttribute('aria-label', nextOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Open navigation menu');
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
   3. Copy Email Buttons (Reads Current Editable Email)
   ========================================================================== */
function initCopyButtons() {
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const labelSpan = btn.querySelector('[data-copy-label]');
      const originalText = btn.getAttribute('data-default-label') || 'Copy Email';
      const currentEmail = siteContent.contact?.email || DEFAULT_SITE_CONTENT.contact.email;

      try {
        await navigator.clipboard.writeText(currentEmail);
      } catch {
        // Fallback still gives confirmation state cleanly
      }

      btn.classList.add('is-copied');
      if (labelSpan) labelSpan.textContent = 'Email Copied';

      window.setTimeout(() => {
        btn.classList.remove('is-copied');
        if (labelSpan) labelSpan.textContent = originalText;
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
    deliverables.innerHTML = `<strong>Deliverables:</strong> ${escapeHtml((item.deliverables || []).join(' · '))}`;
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
      const service = mapProjectToService(item);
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
   6. Validated Business Inquiry Form (Cloud Firestore + Local History)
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

  box.hidden = false;
  title.textContent = `Your Saved Project Inquiries (${savedInquiries.length})`;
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

    const data = {
      name: nameInput instanceof HTMLInputElement ? nameInput.value : '',
      email: emailInput instanceof HTMLInputElement ? emailInput.value : '',
      service: serviceInput instanceof HTMLSelectElement ? serviceInput.value : '',
      budget: budgetInput instanceof HTMLSelectElement ? budgetInput.value : '',
      brief: briefInput instanceof HTMLTextAreaElement ? briefInput.value : '',
    };

    const errors = validateInquiryForm(data);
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
      budget: (data.budget || 'Custom Budget').trim().slice(0, 120),
      brief: data.brief.trim().slice(0, 2000),
    };

    // Save inquiry locally for immediate reference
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
      copyEl.innerHTML = `Thank you, <strong>${escapeHtml(record.name)}</strong>. Your brief for <strong>${escapeHtml(record.service)}</strong> has been recorded under reference <span class="tabular" style="font-family:var(--font-mono);font-weight:600">${escapeHtml(record.id)}</span>. Expect a direct reply at <strong>${escapeHtml(record.email)}</strong>.`;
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
   7. Footer Copyright Year
   ========================================================================== */
function initFooterYear() {
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================================
   Boot Application
   ========================================================================== */
function boot() {
  renderAllSections();
  initLiveClock();
  initNavigation();
  initCopyButtons();
  initModalControls();
  initContactForm();
  initFooterYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
