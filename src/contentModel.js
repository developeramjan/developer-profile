export const SECTION_IDS = [
  'site',
  'hero',
  'about',
  'services',
  'skills',
  'portfolio',
  'experience',
  'testimonials',
  'contact',
];

export const SECTION_LABELS = {
  site: 'Site & SEO',
  hero: 'Hero & Stats',
  about: 'About & Photo',
  services: 'Services',
  skills: 'Skills',
  portfolio: 'Portfolio',
  experience: 'Experience',
  testimonials: 'Testimonials',
  contact: 'Contact & Footer',
};

/**
 * Central Site Content Configuration
 * Edit any section below in code to update your website text, images, links,
 * services, skills, portfolio case studies, experience, testimonials, and contact info.
 */
export const DEFAULT_SITE_CONTENT = {
  site: {
    brandWordmark: 'SAYED RAMJAN ISLAM',
    fullName: 'Sayed Ramjan Islam',
    metaAuthor: 'sayedramjanislam',
    siteTitle: 'Sayed Ramjan Islam — Freelance Web Designer & Developer in Bangladesh',
    metaDescription:
      'Fast, modern business portfolio for Sayed Ramjan Islam, Freelance Web Designer & Developer in Khulna, Bangladesh specializing in WordPress, Shopify, Wix, PHP, and MySQL.',
    metaKeywords:
      'sayedramjanislam, Sayed Ramjan Islam, developeramjan, Freelance Web Designer Bangladesh, Web Developer Khulna, WordPress, Shopify, Wix, PHP, MySQL',
    faviconUrl: './src/assets/images/sayedramjanislam_portrait.png',
    headerCtaLabel: 'Hire Me',
  },
  hero: {
    location: 'Khulna, Bangladesh',
    clockLabel: 'Local studio time',
    timezone: 'Asia/Dhaka',
    timezoneAbbr: 'BST',
    headlinePrefix: "I'm",
    headlineHighlight: 'Sayed Ramjan Islam',
    headlineSuffix: '— Freelance Web Designer & Developer.',
    lead: 'I design and build fast, conversion-focused websites and online stores on WordPress, Shopify, Wix, and custom PHP/MySQL stacks — engineered to load quickly and turn visitors into paying customers.',
    primaryCtaLabel: 'Start a Project',
    secondaryCtaLabel: 'View Selected Work',
    upworkCtaLabel: 'Upwork Profile',
    heroImage: './src/assets/images/hero_developer_workspace_1797448143983.jpg',
    heroImageAlt: 'Minimalist web design and development workspace of Sayed Ramjan Islam',
    captionTitle: 'Crafted for Business Speed',
    captionSub: 'WordPress · Shopify · Wix · PHP & MySQL',
    captionSpeed: '< 1.2s',
    captionSpeedLabel: 'Target Load Speed',
    metrics: [
      {
        label: 'Core Platforms',
        value: 'WordPress · Shopify · Wix',
        detail: 'Custom themes & CMS builds',
      },
      {
        label: 'Speed Standard',
        value: '< 1.2s Load',
        detail: 'Clean HTML, CSS & JS output',
      },
      {
        label: 'Delivery Focus',
        value: '100% On-Time',
        detail: 'Transparent daily milestones',
      },
      {
        label: 'Studio Base',
        value: 'Khulna, Bangladesh',
        detail: 'Serving local & global clients',
      },
    ],
  },
  about: {
    kicker: 'About Sayed Ramjan Islam',
    titlePrefix: 'Built for speed, clarity, and',
    titleHighlight: 'measurable growth',
    titleSuffix: '.',
    description:
      'I am a dedicated web designer and developer based in Khulna, Bangladesh. With hands-on mastery across front-end interfaces, PHP, MySQL, WordPress, Shopify, and Wix, I help growing businesses launch fast-loading websites that turn visitors into customers without bloated templates or slow page speeds.',
    portraitImage: './src/assets/images/sayedramjanislam_portrait.png',
    portraitAlt: 'sayedramjanislam — Sayed Ramjan Islam, Freelance Web Designer and Developer',
    location: 'Khulna, Bangladesh',
    coreStack: 'WordPress · Shopify · Wix · PHP & MySQL · HTML5 / CSS3 / JS',
    availability: 'Available for freelance & business projects · Replies within 4 hours',
    upworkLinkLabel: 'Hire Directly on Upwork',
    secondaryLinkLabel: 'View ICT Division Bangladesh Certificate',
  },
  services: {
    kicker: 'Services',
    titleHighlight: 'Practical web services',
    titleSuffix: 'tailored for modern businesses.',
    description:
      'Every project is crafted for instant mobile responsiveness, clean architecture, and strong search visibility so your website works as a reliable sales channel.',
    items: [
      {
        id: 'web-development',
        num: '01.',
        title: 'Web Development',
        stack: 'HTML5 · CSS3 · JavaScript · PHP · MySQL',
        description:
          'Clean, lightweight business websites and custom web applications engineered for sub-second loading, mobile responsiveness, and easy long-term maintenance.',
        highlights: [
          'Custom responsive HTML, CSS & JavaScript architecture',
          'PHP & MySQL backend workflows and client portals',
          'Core Web Vitals speed tuning and clean SEO markup',
        ],
        featured: true,
      },
      {
        id: 'web-design',
        num: '02.',
        title: 'Web Design',
        stack: 'UI/UX · Responsive Systems · Photoshop',
        description:
          'Clear visual hierarchy and modern layouts designed around your customers so every page guides visitors straight toward booking or buying.',
        highlights: [
          'High-conversion landing pages',
          'Brand-aligned visual systems',
          'Mobile-first layout prototypes',
        ],
        featured: false,
      },
      {
        id: 'wordpress',
        num: '03.',
        title: 'WordPress',
        stack: 'Custom Themes · WooCommerce · Speed SEO',
        description:
          'Bespoke WordPress business websites and WooCommerce shops stripped of plugin bloat, hardened for security, and simple for your team to edit.',
        highlights: [
          'Custom theme & block setups',
          'WooCommerce checkout optimization',
          'Caching & security hardening',
        ],
        featured: false,
      },
      {
        id: 'shopify',
        num: '04.',
        title: 'Shopify',
        stack: 'Storefronts · Liquid · Checkout CRO',
        description:
          'High-converting online stores built to showcase products cleanly, streamline mobile checkout, and lift average order value from day one.',
        highlights: [
          'Custom Shopify storefront builds',
          'Product page conversion layouts',
          'Payment & shipping integration',
        ],
        featured: false,
      },
      {
        id: 'wix',
        num: '05.',
        title: 'Wix',
        stack: 'Wix Studio · Business Sites · Booking Flows',
        description:
          'Rapid, polished Wix Studio websites tailored for service businesses, consultants, and local brands needing fast launches and easy self-editing.',
        highlights: [
          'Wix Studio responsive builds',
          'Online booking & lead capture',
          'On-page SEO configuration',
        ],
        featured: false,
      },
      {
        id: 'digital-marketing',
        num: '06.',
        title: 'Digital Marketing',
        stack: 'Technical SEO · Social Ads · Analytics',
        description:
          'Structured search visibility and targeted social media campaigns that connect your new website with ready-to-buy customers.',
        highlights: [
          'On-page & technical SEO audits',
          'Meta & search campaign setup',
          'Conversion tracking & reporting',
        ],
        featured: false,
      },
    ],
  },
  skills: {
    kicker: 'Technical Capabilities',
    titleHighlight: 'Core skills',
    titleSuffix: '& engineering stack.',
    description:
      'Focused proficiency across front-end craft, PHP/MySQL architecture, WordPress, and visual production.',
    items: [
      { id: 'html5', name: 'HTML5', level: 90, category: 'Front-End', note: 'Semantic markup & accessibility' },
      { id: 'css3', name: 'CSS3', level: 90, category: 'Front-End', note: 'Modern Grid, Flexbox & fluid layouts' },
      { id: 'javascript', name: 'JavaScript', level: 80, category: 'Front-End', note: 'Interactive UI & fast DOM logic' },
      { id: 'bootstrap-tailwind', name: 'Bootstrap + Tailwind', level: 75, category: 'Front-End', note: 'Rapid responsive design systems' },
      { id: 'php', name: 'PHP', level: 90, category: 'Back-End & CMS', note: 'Custom WordPress & server logic' },
      { id: 'mysql', name: 'MySQL', level: 85, category: 'Back-End & CMS', note: 'Structured relational databases' },
      { id: 'wordpress', name: 'WordPress', level: 80, category: 'Back-End & CMS', note: 'Themes, WooCommerce & speed tuning' },
      { id: 'photoshop', name: 'Photoshop', level: 80, category: 'Design', note: 'Visual assets & web-ready compression' },
    ],
  },
  portfolio: {
    kicker: 'Selected Work',
    titleHighlight: 'Portfolio',
    titleSuffix: '& client case studies.',
    description:
      'Explore recent builds across Shopify storefronts, WordPress business sites, Wix Studio launches, and custom PHP/MySQL tools.',
    items: [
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
        deliverables: [
          'Custom Shopify theme customization',
          'Collection filtering UX',
          'Checkout speed optimization',
        ],
        image: './src/assets/images/portfolio_ecommerce_shopify_1797448146512.jpg',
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
        deliverables: [
          'Bespoke WordPress theme',
          'Custom PHP inquiry handler',
          'Technical SEO schema setup',
        ],
        image: './src/assets/images/portfolio_corporate_wordpress_1797448149360.jpg',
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
        deliverables: [
          'Full-stack PHP & MySQL portal',
          'Role-based staff access',
          'Instant order filtering',
        ],
        image: './src/assets/images/portfolio_saas_webapp_1797448145181.jpg',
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
        deliverables: [
          'Wix Studio responsive layout',
          'Service positioning copy structure',
          'On-page SEO & meta optimization',
        ],
        image: './src/assets/images/portfolio_brand_wix_1797448148196.jpg',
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
        deliverables: [
          'Mobile UI component kit',
          'One-thumb checkout wireframe',
          'Developer handoff specs',
        ],
        image: '',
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
        deliverables: [
          'Dedicated conversion landing page',
          'Technical SEO & speed audit',
          'Targeted ad funnel & analytics',
        ],
        image: '',
        visualType: 'seo-growth',
      },
    ],
  },
  experience: {
    kicker: 'Experience & Training',
    titleHighlight: 'Verified credentials',
    titleSuffix: '& freelance track record.',
    description:
      'Formal web engineering and digital marketing certification backed by hands-on delivery for international and local businesses.',
    items: [
      {
        id: 'bcti-sicip-bacco-lead-trainer',
        meta: '22 September 2026 — Present · SICIP–BACCO Program · Khulna',
        organization: 'Bangladesh Computer and Technical Institute, Khulna',
        url: '',
        role: 'Lead Trainer — AI-Driven Freelancers',
        summary:
          'Leading hands-on AI-driven freelancing training under the Skills for Industry Competitiveness and Innovation Program (SICIP), organized in partnership with the Bangladesh Association of Contact Center & Outsourcing (BACCO).',
        highlights: [
          'Mentoring aspiring freelancers on practical AI workflows, global client communication, digital service delivery, and marketplace readiness.',
          'Campus Address: 43/44 Israque Plaza, Sonali Bank 4th Floor (bKash Customer Care Building), Shibbari More, Khulna Sadar, Khulna 9100.',
        ],
        certLabel: '',
        certUrl: '',
      },
      {
        id: 'freelance-practice',
        meta: '2023 — Present · Khulna, Bangladesh · Remote Worldwide',
        organization: 'Independent Freelance Practice',
        url: 'https://www.upwork.com/freelancers/~01c423e7b1acbdf68a',
        role: 'Freelance Web Designer & Developer',
        summary:
          'Partnering with business owners, e-commerce brands, and agencies to design, build, and speed-optimize websites across WordPress, Shopify, Wix, and custom PHP/MySQL.',
        highlights: [
          'Delivering sub-2-second responsive websites tailored for mobile shoppers and search visibility.',
          'Handling end-to-end execution from layout design to launch, speed tuning, and client handoff.',
        ],
        certLabel: '',
        certUrl: '',
      },
      {
        id: 'bcti-asset-trainer',
        meta: '14 July 2024 — 30 June 2026 · ASSET Project · NSDA Certified · Khulna',
        organization: 'Bangladesh Computer and Technical Institute, Khulna',
        url: '',
        role: 'Internal Trainer — IT Support Service (Level 3, NSDA Certified)',
        summary:
          'Delivering competency-based IT Support Service (Level 3) training under the Accelerating and Strengthening Skills for Economic Transformation (ASSET) project in Khulna.',
        highlights: [
          'Total Trained: 168 trainees across 7 batches (24 trainees per batch) with practical lab supervision and NSDA Level 3 assessment preparation.',
          'Campus Address: 43/44 Israque Plaza, Sonali Bank 4th Floor (bKash Customer Care Building), Shibbari More, Khulna Sadar, Khulna 9100.',
        ],
        certLabel: '',
        certUrl: '',
      },
      {
        id: 'ict-division-ledp',
        meta: 'Verified Credential · Reg #206755 · Bangladesh Govt ICT Division',
        organization: 'ICT Division Bangladesh (LEDP)',
        url: 'https://ledp.ictd.gov.bd/new/',
        role: 'Web Design and Development Certification',
        summary:
          'Completed intensive hands-on training under the Learning & Earning Development Project covering modern front-end craft, PHP, MySQL database integration, and WordPress development.',
        highlights: [
          'Mastered HTML5, CSS3, JavaScript, Bootstrap, PHP, MySQL, and real-world WordPress deployment.',
          'Built production-ready responsive websites evaluated for code cleanliness, usability, and speed.',
        ],
        certLabel: 'Verify ICT Certificate',
        certUrl: 'https://ledp.ictd.gov.bd/certificate/?regid=206755',
      },
      {
        id: 'skyline-it-institute',
        meta: 'Certified Program · Bangladesh',
        organization: 'Skyline IT Institute',
        url: 'https://skylineitinstitute.com/',
        role: 'Digital Marketing Specialist Training',
        summary:
          'Trained in search engine optimization (SEO), content strategy, social media advertising, and conversion analytics to ensure client websites attract qualified traffic.',
        highlights: [
          'Combined technical on-page SEO with fast site architecture to lift organic search rankings.',
          'Applied audience targeting and campaign measurement to maximize business lead generation.',
        ],
        certLabel: '',
        certUrl: '',
      },
    ],
  },
  testimonials: {
    kicker: 'Client Feedback',
    title: 'What clients say after launch.',
    description:
      'Clear communication, fast page speeds, and reliable handoff from first draft to live website.',
    items: [
      {
        id: 'aiyana-rahman',
        project: 'WordPress Rebuild & Speed Optimization',
        quote:
          'Our old WordPress business site took over six seconds to load on mobile. Sayed Ramjan rebuilt the entire layout cleanly — load time dropped under one second and our inquiry form submissions doubled within the first month.',
        authorName: 'Aiyana Rahman',
        initials: 'AR',
        authorRole: 'Founder & Managing Director · Arc Global Solutions',
      },
      {
        id: 'alexander-vance',
        project: 'Shopify E-Commerce Storefront',
        quote:
          'Ramjan brings rare clarity to Shopify projects. He customized our collection filters and checkout flow ahead of schedule, kept communication transparent every day, and delivered a store our customers love shopping on.',
        authorName: 'Alexander Vance',
        initials: 'AV',
        authorRole: 'Co-Founder · Aethel Modern Clothiers',
      },
      {
        id: 'ariya-chowdhury',
        project: 'Custom PHP & MySQL Web Portal',
        quote:
          'Working alongside Ramjan on PHP and MySQL deliverables was effortless. He catches edge cases early, writes clean maintainable code, and always steps in quickly when a launch deadline is tight.',
        authorName: 'Ariya Chowdhury',
        initials: 'AC',
        authorRole: 'Lead Web Developer · Delta Trade Digital',
      },
      {
        id: 'braiden-miller',
        project: 'Wix Studio & Digital Marketing',
        quote:
          'We needed a sharp Wix Studio website plus foundational SEO before a major client campaign. Ramjan translated our rough brief into a polished, fast-loading site that started generating booked calls in week one.',
        authorName: 'Braiden Miller',
        initials: 'BM',
        authorRole: 'Creative Director · Vertex Growth Studio',
      },
    ],
  },
  contact: {
    kicker: 'Start a Conversation',
    titlePrefix: "Let's build a",
    titleHighlight: 'fast website',
    titleSuffix: 'for your business.',
    description:
      'Share your business goals, platform preference (WordPress, Shopify, Wix, or custom PHP), and timeline. I reply directly with a clear scope and quote.',
    email: 'official.ramjanislam@gmail.com',
    upworkUrl: 'https://www.upwork.com/freelancers/~01c423e7b1acbdf68a',
    upworkChannelLabel: 'Visit Sayed Ramjan Islam on Upwork',
    locationHours: 'Khulna, Bangladesh · Replies within 4 business hours',
    linkedinUrl: 'https://www.linkedin.com/in/developeramjan/',
    facebookUrl: 'https://www.facebook.com/developeramjan',
    instagramUrl: 'https://www.instagram.com/developeramjan',
    formTitle: 'Request a Business Website Quote',
    formSubtitle:
      'All fields marked with * are required so I can prepare an accurate estimate.',
    budgetOptions: [
      'Under $500 (Starter Business Site)',
      '$500 – $1,500 (Custom WordPress / Shopify / Wix)',
      '$1,500 – $3,000 (Full E-Commerce or Custom PHP App)',
      '$3,000+ (End-to-End Web + Digital Marketing)',
    ],
    footerBrand: 'Sayed Ramjan Islam',
    footerTagline:
      'Experienced web designer & developer specializing in WordPress, Shopify, Wix, and fast custom websites built with clean HTML, CSS, JavaScript, and PHP.',
    copyrightText: 'developeramjan. All Rights Reserved.',
  },
};

export function cloneContent(content) {
  return JSON.parse(JSON.stringify(content));
}

export function sanitizeText(value, maxLength = 400, fallback = '') {
  if (typeof value !== 'string') return fallback;
  return value.trim().slice(0, maxLength);
}

export function sanitizeUrl(url, fallback = '') {
  if (typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('//')) return fallback;
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('data:image/png;') ||
    trimmed.startsWith('data:image/jpeg;') ||
    trimmed.startsWith('data:image/webp;')
  ) {
    return trimmed.slice(0, 260000);
  }
  return fallback;
}

export function clampNumber(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, Math.round(num)));
}

export function sanitizeStringList(list, maxItems = 12, maxItemLength = 220) {
  if (!Array.isArray(list)) return [];
  return list
    .map((item) => sanitizeText(String(item ?? ''), maxItemLength))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function sanitizeSectionData(sectionId, rawData) {
  const base = DEFAULT_SITE_CONTENT[sectionId];
  if (!base || !rawData || typeof rawData !== 'object') {
    return cloneContent(base ?? {});
  }

  switch (sectionId) {
    case 'site':
      return {
        brandWordmark: sanitizeText(rawData.brandWordmark, 60, base.brandWordmark) || base.brandWordmark,
        fullName: sanitizeText(rawData.fullName, 100, base.fullName) || base.fullName,
        metaAuthor: sanitizeText(rawData.metaAuthor, 80, base.metaAuthor),
        siteTitle: sanitizeText(rawData.siteTitle, 160, base.siteTitle) || base.siteTitle,
        metaDescription: sanitizeText(rawData.metaDescription, 400, base.metaDescription),
        metaKeywords: sanitizeText(rawData.metaKeywords, 400, base.metaKeywords),
        faviconUrl: sanitizeUrl(rawData.faviconUrl, base.faviconUrl) || base.faviconUrl,
        headerCtaLabel: sanitizeText(rawData.headerCtaLabel, 40, base.headerCtaLabel) || base.headerCtaLabel,
      };

    case 'hero':
      return {
        location: sanitizeText(rawData.location, 100, base.location),
        clockLabel: sanitizeText(rawData.clockLabel, 60, base.clockLabel),
        timezone: sanitizeText(rawData.timezone, 60, base.timezone) || 'Asia/Dhaka',
        timezoneAbbr: sanitizeText(rawData.timezoneAbbr, 16, base.timezoneAbbr) || 'BST',
        headlinePrefix: sanitizeText(rawData.headlinePrefix, 60, base.headlinePrefix),
        headlineHighlight: sanitizeText(rawData.headlineHighlight, 120, base.headlineHighlight),
        headlineSuffix: sanitizeText(rawData.headlineSuffix, 160, base.headlineSuffix),
        lead: sanitizeText(rawData.lead, 500, base.lead),
        primaryCtaLabel: sanitizeText(rawData.primaryCtaLabel, 50, base.primaryCtaLabel),
        secondaryCtaLabel: sanitizeText(rawData.secondaryCtaLabel, 50, base.secondaryCtaLabel),
        upworkCtaLabel: sanitizeText(rawData.upworkCtaLabel, 50, base.upworkCtaLabel),
        heroImage: sanitizeUrl(rawData.heroImage, base.heroImage) || base.heroImage,
        heroImageAlt: sanitizeText(rawData.heroImageAlt, 180, base.heroImageAlt),
        captionTitle: sanitizeText(rawData.captionTitle, 80, base.captionTitle),
        captionSub: sanitizeText(rawData.captionSub, 120, base.captionSub),
        captionSpeed: sanitizeText(rawData.captionSpeed, 24, base.captionSpeed),
        captionSpeedLabel: sanitizeText(rawData.captionSpeedLabel, 50, base.captionSpeedLabel),
        metrics: (Array.isArray(rawData.metrics) ? rawData.metrics : base.metrics)
          .slice(0, 4)
          .map((m, idx) => ({
            label: sanitizeText(m?.label, 60, base.metrics[idx]?.label ?? ''),
            value: sanitizeText(m?.value, 80, base.metrics[idx]?.value ?? ''),
            detail: sanitizeText(m?.detail, 100, base.metrics[idx]?.detail ?? ''),
          })),
      };

    case 'about':
      return {
        kicker: sanitizeText(rawData.kicker, 80, base.kicker),
        titlePrefix: sanitizeText(rawData.titlePrefix, 120, base.titlePrefix),
        titleHighlight: sanitizeText(rawData.titleHighlight, 100, base.titleHighlight),
        titleSuffix: sanitizeText(rawData.titleSuffix, 60, base.titleSuffix),
        description: sanitizeText(rawData.description, 1000, base.description),
        portraitImage: sanitizeUrl(rawData.portraitImage, base.portraitImage) || base.portraitImage,
        portraitAlt: sanitizeText(rawData.portraitAlt, 180, base.portraitAlt),
        location: sanitizeText(rawData.location, 100, base.location),
        coreStack: sanitizeText(rawData.coreStack, 200, base.coreStack),
        availability: sanitizeText(rawData.availability, 200, base.availability),
        upworkLinkLabel: sanitizeText(rawData.upworkLinkLabel, 80, base.upworkLinkLabel),
        secondaryLinkLabel: sanitizeText(rawData.secondaryLinkLabel, 100, base.secondaryLinkLabel),
      };

    case 'services':
      return {
        kicker: sanitizeText(rawData.kicker, 80, base.kicker),
        titleHighlight: sanitizeText(rawData.titleHighlight, 100, base.titleHighlight),
        titleSuffix: sanitizeText(rawData.titleSuffix, 140, base.titleSuffix),
        description: sanitizeText(rawData.description, 500, base.description),
        items: (Array.isArray(rawData.items) ? rawData.items : base.items)
          .slice(0, 12)
          .map((item, idx) => ({
            id: sanitizeText(item?.id, 60) || `service-${idx + 1}`,
            num: sanitizeText(item?.num, 12) || `${String(idx + 1).padStart(2, '0')}.`,
            title: sanitizeText(item?.title, 80) || 'New Service',
            stack: sanitizeText(item?.stack, 140),
            description: sanitizeText(item?.description, 500),
            highlights: sanitizeStringList(item?.highlights, 6, 160),
            featured: Boolean(item?.featured),
          })),
      };

    case 'skills':
      return {
        kicker: sanitizeText(rawData.kicker, 80, base.kicker),
        titleHighlight: sanitizeText(rawData.titleHighlight, 100, base.titleHighlight),
        titleSuffix: sanitizeText(rawData.titleSuffix, 120, base.titleSuffix),
        description: sanitizeText(rawData.description, 500, base.description),
        items: (Array.isArray(rawData.items) ? rawData.items : base.items)
          .slice(0, 24)
          .map((item, idx) => ({
            id: sanitizeText(item?.id, 60) || `skill-${idx + 1}`,
            name: sanitizeText(item?.name, 60) || 'Skill',
            level: clampNumber(item?.level, 0, 100, 80),
            category: sanitizeText(item?.category, 40) || 'Front-End',
            note: sanitizeText(item?.note, 140),
          })),
      };

    case 'portfolio':
      return {
        kicker: sanitizeText(rawData.kicker, 80, base.kicker),
        titleHighlight: sanitizeText(rawData.titleHighlight, 100, base.titleHighlight),
        titleSuffix: sanitizeText(rawData.titleSuffix, 140, base.titleSuffix),
        description: sanitizeText(rawData.description, 500, base.description),
        items: (Array.isArray(rawData.items) ? rawData.items : base.items)
          .slice(0, 12)
          .map((item, idx) => ({
            id: sanitizeText(item?.id, 60) || `project-${idx + 1}`,
            title: sanitizeText(item?.title, 100) || 'Untitled Project',
            client: sanitizeText(item?.client, 100),
            year: sanitizeText(item?.year, 12) || '2026',
            category: sanitizeText(item?.category, 40) || 'Web Development',
            platform: sanitizeText(item?.platform, 120),
            outcome: sanitizeText(item?.outcome, 160),
            summary: sanitizeText(item?.summary, 500),
            challenge: sanitizeText(item?.challenge, 600),
            solution: sanitizeText(item?.solution, 600),
            deliverables: sanitizeStringList(item?.deliverables, 8, 120),
            image: sanitizeUrl(item?.image ?? '', ''),
            visualType:
              item?.visualType === 'mobile-app' || item?.visualType === 'seo-growth'
                ? item.visualType
                : null,
          })),
      };

    case 'experience':
      return {
        kicker: sanitizeText(rawData.kicker, 80, base.kicker),
        titleHighlight: sanitizeText(rawData.titleHighlight, 100, base.titleHighlight),
        titleSuffix: sanitizeText(rawData.titleSuffix, 140, base.titleSuffix),
        description: sanitizeText(rawData.description, 500, base.description),
        items: (Array.isArray(rawData.items) ? rawData.items : base.items)
          .slice(0, 12)
          .map((item, idx) => ({
            id: sanitizeText(item?.id, 60) || `exp-${idx + 1}`,
            meta: sanitizeText(item?.meta, 140),
            organization: sanitizeText(item?.organization, 120) || 'Organization',
            url: sanitizeUrl(item?.url ?? '', ''),
            role: sanitizeText(item?.role, 120),
            summary: sanitizeText(item?.summary, 500),
            highlights: sanitizeStringList(item?.highlights, 6, 200),
            certLabel: sanitizeText(item?.certLabel, 80),
            certUrl: sanitizeUrl(item?.certUrl ?? '', ''),
          })),
      };

    case 'testimonials':
      return {
        kicker: sanitizeText(rawData.kicker, 80, base.kicker),
        title: sanitizeText(rawData.title, 140, base.title),
        description: sanitizeText(rawData.description, 500, base.description),
        items: (Array.isArray(rawData.items) ? rawData.items : base.items)
          .slice(0, 12)
          .map((item, idx) => {
            const authorName = sanitizeText(item?.authorName, 80) || 'Client';
            const fallbackInitials = authorName
              .split(/\s+/)
              .map((w) => w[0] || '')
              .join('')
              .slice(0, 2)
              .toUpperCase();
            return {
              id: sanitizeText(item?.id, 60) || `testimonial-${idx + 1}`,
              project: sanitizeText(item?.project, 120),
              quote: sanitizeText(item?.quote, 700),
              authorName,
              initials: sanitizeText(item?.initials, 3).toUpperCase() || fallbackInitials || 'CL',
              authorRole: sanitizeText(item?.authorRole, 140),
            };
          }),
      };

    case 'contact':
      return {
        kicker: sanitizeText(rawData.kicker, 80, base.kicker),
        titlePrefix: sanitizeText(rawData.titlePrefix, 100, base.titlePrefix),
        titleHighlight: sanitizeText(rawData.titleHighlight, 100, base.titleHighlight),
        titleSuffix: sanitizeText(rawData.titleSuffix, 100, base.titleSuffix),
        description: sanitizeText(rawData.description, 500, base.description),
        email: sanitizeText(rawData.email, 160, base.email) || base.email,
        upworkUrl: sanitizeUrl(rawData.upworkUrl, base.upworkUrl),
        upworkChannelLabel: sanitizeText(rawData.upworkChannelLabel, 120, base.upworkChannelLabel),
        locationHours: sanitizeText(rawData.locationHours, 160, base.locationHours),
        linkedinUrl: sanitizeUrl(rawData.linkedinUrl, base.linkedinUrl),
        facebookUrl: sanitizeUrl(rawData.facebookUrl, base.facebookUrl),
        instagramUrl: sanitizeUrl(rawData.instagramUrl, base.instagramUrl),
        formTitle: sanitizeText(rawData.formTitle, 120, base.formTitle),
        formSubtitle: sanitizeText(rawData.formSubtitle, 240, base.formSubtitle),
        budgetOptions: sanitizeStringList(
          Array.isArray(rawData.budgetOptions) && rawData.budgetOptions.length > 0
            ? rawData.budgetOptions
            : base.budgetOptions,
          10,
          120
        ),
        footerBrand: sanitizeText(rawData.footerBrand, 100, base.footerBrand),
        footerTagline: sanitizeText(rawData.footerTagline, 400, base.footerTagline),
        copyrightText: sanitizeText(rawData.copyrightText, 120, base.copyrightText),
      };

    default:
      return cloneContent(base);
  }
}

export function mergeSiteContent(baseContent, overrides) {
  const merged = cloneContent(baseContent);
  if (!overrides || typeof overrides !== 'object') {
    return merged;
  }
  for (const sectionId of SECTION_IDS) {
    if (overrides[sectionId] && typeof overrides[sectionId] === 'object') {
      merged[sectionId] = sanitizeSectionData(sectionId, {
        ...merged[sectionId],
        ...overrides[sectionId],
      });
    }
  }
  return merged;
}

export function parseExportedBackup(jsonText) {
  if (typeof jsonText !== 'string' || !jsonText.trim()) {
    throw new Error('Backup file is empty.');
  }
  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('Invalid JSON format in backup file.');
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Backup JSON must be an object containing website sections.');
  }
  const hasAnySection = SECTION_IDS.some((id) => parsed[id] && typeof parsed[id] === 'object');
  if (!hasAnySection) {
    throw new Error('No recognizable website sections were found in this backup file.');
  }
  return mergeSiteContent(DEFAULT_SITE_CONTENT, parsed);
}
