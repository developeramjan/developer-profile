export const PROFILE_EMAIL = 'official.ramjanislam@gmail.com';

export const SKILLS_DATA = [
  { id: 'html5', name: 'HTML5', level: 90, category: 'Front-End', note: 'Semantic markup & accessibility' },
  { id: 'css3', name: 'CSS3', level: 90, category: 'Front-End', note: 'Modern Grid, Flexbox & fluid layouts' },
  { id: 'javascript', name: 'JavaScript', level: 80, category: 'Front-End', note: 'Interactive UI & fast DOM logic' },
  { id: 'bootstrap-tailwind', name: 'Bootstrap + Tailwind', level: 75, category: 'Front-End', note: 'Rapid responsive design systems' },
  { id: 'php', name: 'PHP', level: 90, category: 'Back-End & CMS', note: 'Custom WordPress & server logic' },
  { id: 'mysql', name: 'MySQL', level: 85, category: 'Back-End & CMS', note: 'Structured relational databases' },
  { id: 'wordpress', name: 'WordPress', level: 80, category: 'Back-End & CMS', note: 'Themes, WooCommerce & speed tuning' },
  { id: 'photoshop', name: 'Photoshop', level: 80, category: 'Design', note: 'Visual assets & web-ready compression' },
];

export const PORTFOLIO_DATA = [
  {
    id: 'aethel-shopify-store',
    title: 'Aethel Apparel Storefront',
    client: 'Aethel Modern Clothiers',
    year: '2026',
    category: 'E-Commerce',
    platform: 'Shopify · Liquid · Custom CSS',
    outcome: '0.9s mobile load · +38% checkout completion',
    summary:
      'Redesigned a slow legacy apparel catalog into a clean, minimalist Shopify storefront focused on instant filtering and frictionless mobile purchasing.',
    challenge:
      'Heavy third-party apps pushed mobile load times past 5 seconds and caused high cart drop-off during seasonal product launches.',
    solution:
      'Rebuilt collection templates in clean Shopify Liquid, compressed product imagery to next-gen formats, and streamlined the slide-out cart drawer.',
    deliverables: ['Custom Shopify theme customization', 'Collection filtering UX', 'Checkout speed optimization'],
    image: '/src/assets/images/portfolio_ecommerce_shopify_1797448146512.jpg',
    visualType: null,
  },
  {
    id: 'arc-global-wordpress',
    title: 'Arc Global Consulting Portal',
    client: 'Arc Global Solutions',
    year: '2026',
    category: 'Web Development',
    platform: 'WordPress · PHP · MySQL',
    outcome: '98/100 Lighthouse Performance · 2.4x inbound leads',
    summary:
      'Built a fast corporate WordPress portal with custom PHP service directories, clean editorial case studies, and automated client inquiry routing.',
    challenge:
      'The firm needed an authoritative multi-service website that non-technical staff could update daily without breaking spacing or speed.',
    solution:
      'Engineered modular custom block templates backed by lean PHP queries and strict asset loading, cutting page weight by 68%.',
    deliverables: ['Bespoke WordPress theme', 'Custom PHP inquiry handler', 'Technical SEO schema setup'],
    image: '/src/assets/images/portfolio_corporate_wordpress_1797448149360.jpg',
    visualType: null,
  },
  {
    id: 'khulna-commerce-dashboard',
    title: 'Retail Operations & Booking Suite',
    client: 'Delta Trade Logistics',
    year: '2025',
    category: 'Web Development',
    platform: 'JavaScript · PHP · MySQL · CSS3',
    outcome: '11 hours saved weekly on manual order tracking',
    summary:
      'Developed a responsive browser-based operations portal for managing client orders, dispatch schedules, and revenue summaries in real time.',
    challenge:
      'Spreadsheets and disconnected chat messages led to missed dispatch windows and slow weekly reporting for the management team.',
    solution:
      'Created a structured MySQL schema with fast PHP endpoints and a clean, single-screen dashboard interface tailored for both desktop and tablet.',
    deliverables: ['Full-stack PHP & MySQL portal', 'Role-based staff access', 'Instant order filtering'],
    image: '/src/assets/images/portfolio_saas_webapp_1797448145181.jpg',
    visualType: null,
  },
  {
    id: 'vertex-wix-agency',
    title: 'Vertex Creative Agency Site',
    client: 'Vertex Growth Studio',
    year: '2025',
    category: 'Web Design',
    platform: 'Wix Studio · SEO · Brand UI',
    outcome: '+54% discovery calls booked in first 90 days',
    summary:
      'Designed and launched a bold, crisp agency website on Wix Studio featuring structured case study storytelling and integrated calendar booking.',
    challenge:
      'The agency wanted a sharp modern presence they could update internally for new client pitches without relying on a developer for small edits.',
    solution:
      'Crafted a clean responsive design system in Wix Studio with tight typography, fast-loading vector graphics, and a 2-step consultation form.',
    deliverables: ['Wix Studio responsive layout', 'Service positioning copy structure', 'On-page SEO & meta optimization'],
    image: '/src/assets/images/portfolio_brand_wix_1797448148196.jpg',
    visualType: null,
  },
  {
    id: 'swiftcart-mobile-ui',
    title: 'SwiftCart Local Delivery UI',
    client: 'SwiftCart Bangladesh',
    year: '2025',
    category: 'Growth & Apps',
    platform: 'Mobile UI Design · Design System',
    outcome: '32% faster repeat ordering flow',
    summary:
      'Designed a clean mobile commerce and delivery interface system built for low-bandwidth 4G connections and one-thumb checkout usability.',
    challenge:
      'Shoppers struggled with cluttered product cards and multi-page forms on smaller Android screens.',
    solution:
      'Created a streamlined 3-tap cart flow, high-contrast typography scale, and lightweight visual components optimized for quick scanning.',
    deliverables: ['Mobile UI component kit', 'One-thumb checkout wireframe', 'Developer handoff specs'],
    image: null,
    visualType: 'mobile-app',
  },
  {
    id: 'local-seo-growth-campaign',
    title: 'Search & Social Lead Funnel',
    client: 'Noor Home Interiors',
    year: '2026',
    category: 'Growth & Apps',
    platform: 'Digital Marketing · Technical SEO · Landing Page',
    outcome: '+140% qualified organic & ad inquiries in 6 months',
    summary:
      'Paired a fast-loading WordPress landing page with targeted search and social media campaigns to drive consistent showroom consultation bookings.',
    challenge:
      'High ad spend was generating clicks to a slow homepage with no clear call-to-action or conversion tracking.',
    solution:
      'Built dedicated service landing pages loading under 1 second, installed clean conversion tracking, and refined local search keyword targeting.',
    deliverables: ['Dedicated conversion landing page', 'Technical SEO & speed audit', 'Targeted ad funnel & analytics'],
    image: null,
    visualType: 'seo-growth',
  },
];

export function formatLiveClock(date, timeZone) {
  const options = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  };
  if (timeZone) {
    options.timeZone = timeZone;
  }

  const formatter = new Intl.DateTimeFormat('en-US', options);
  const parts = formatter.formatToParts(date);

  const hour = parts.find((p) => p.type === 'hour')?.value ?? '12';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const second = parts.find((p) => p.type === 'second')?.value ?? '00';
  const meridiem = (parts.find((p) => p.type === 'dayPeriod')?.value ?? 'AM').toUpperCase();

  const time = `${hour}:${minute}:${second}`;
  return {
    time,
    meridiem,
    full: `${time} ${meridiem}`,
  };
}

export function filterPortfolioItems(items, category, allLabel = 'All') {
  if (!category || category === 'All' || category === allLabel || category === 'সব') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function filterSkills(skills, category, allLabel = 'All') {
  if (!category || category === 'All' || category === allLabel || category === 'সব') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function getNextPortfolioIndex(currentIndex, total, direction) {
  if (total <= 0) {
    return -1;
  }
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}

const SERVICE_ID_FALLBACK_TITLES = {
  shopify: 'Shopify',
  wordpress: 'WordPress',
  wix: 'Wix',
  'digital-marketing': 'Digital Marketing',
  'web-design': 'Web Design',
  'web-development': 'Web Development',
};

export function mapProjectToService(item, serviceItems = null) {
  let serviceId = 'web-development';
  if (item) {
    const platform = String(item.platform ?? '');
    const category = String(item.category ?? '');
    if (platform.includes('Shopify') || platform.includes('শপিফাই')) {
      serviceId = 'shopify';
    } else if (platform.includes('WordPress') || platform.includes('ওয়ার্ডপ্রেস')) {
      serviceId = 'wordpress';
    } else if (platform.includes('Wix') || platform.includes('উইক্স')) {
      serviceId = 'wix';
    } else if (platform.includes('Digital Marketing') || platform.includes('ডিজিটাল মার্কেটিং')) {
      serviceId = 'digital-marketing';
    } else if (category === 'Web Design' || category === 'ওয়েব ডিজাইন') {
      serviceId = 'web-design';
    }
  }

  if (Array.isArray(serviceItems) && serviceItems.length > 0) {
    const match = serviceItems.find((srv) => srv.id === serviceId);
    if (match?.title) return match.title;
  }

  return SERVICE_ID_FALLBACK_TITLES[serviceId] || 'Web Development';
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const DEFAULT_VALIDATION_MESSAGES = {
  nameRequired: 'Please enter your name (at least 2 characters).',
  nameTooLong: 'Name must be 120 characters or fewer.',
  emailInvalid: 'Please enter a valid business or personal email address.',
  emailTooLong: 'Email address must be 160 characters or fewer.',
  serviceRequired: 'Please select the service you need.',
  briefRequired: 'Please share a short project brief (at least 15 characters).',
  briefTooLong: 'Project brief must be 2,000 characters or fewer.',
};

export function validateInquiryForm(data, messages = null) {
  const m = { ...DEFAULT_VALIDATION_MESSAGES, ...(messages || {}) };
  const errors = {};
  const name = (data.name ?? '').trim();
  const email = (data.email ?? '').trim();
  const service = (data.service ?? '').trim();
  const brief = (data.brief ?? '').trim();

  if (!name || name.length < 2) {
    errors.name = m.nameRequired;
  } else if (name.length > 120) {
    errors.name = m.nameTooLong;
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = m.emailInvalid;
  } else if (email.length > 160) {
    errors.email = m.emailTooLong;
  }
  if (!service || service.length < 2 || service.length > 80) {
    errors.service = m.serviceRequired;
  }
  if (!brief || brief.length < 15) {
    errors.brief = m.briefRequired;
  } else if (brief.length > 2000) {
    errors.brief = m.briefTooLong;
  }

  return errors;
}

export function hasValidationErrors(errors) {
  return Object.keys(errors).length > 0;
}
