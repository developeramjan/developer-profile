import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SITE_CONTENT,
  SECTION_IDS,
  mergeSiteContent,
  parseExportedBackup,
  sanitizeSectionData,
  sanitizeUrl,
} from './contentModel.js';
import {
  BANGLA_SITE_CONTENT,
  UI_STRINGS,
  getUiStrings,
  normalizeLanguage,
  toBanglaDigits,
} from './contentBn.js';

test('DEFAULT_SITE_CONTENT includes all 9 canonical editable sections', () => {
  for (const id of SECTION_IDS) {
    assert.ok(DEFAULT_SITE_CONTENT[id], `Missing default content for section: ${id}`);
  }
  assert.equal(DEFAULT_SITE_CONTENT.contact.email, 'official.ramjanislam@gmail.com');
  assert.equal(DEFAULT_SITE_CONTENT.contact.linkedinUrl, 'https://www.linkedin.com/in/developeramjan/');
  assert.equal(DEFAULT_SITE_CONTENT.site.metaAuthor, 'sayedramjanislam');
});

test('sanitizeUrl blocks unsafe protocols and allows safe URLs and data images', () => {
  assert.equal(sanitizeUrl('javascript:alert(1)', '/fallback.png'), '/fallback.png');
  assert.equal(sanitizeUrl('vbscript:msgbox(1)', ''), '');
  assert.equal(sanitizeUrl('//evil.example/payload.js', ''), '');
  assert.equal(sanitizeUrl('data:image/svg+xml,<svg onload=alert(1)>', ''), '');
  assert.equal(sanitizeUrl('https://example.com/work', ''), 'https://example.com/work');
  assert.equal(sanitizeUrl('/assets/aistudio/photo.png', ''), '/assets/aistudio/photo.png');
  assert.equal(
    sanitizeUrl('./src/assets/images/sayedramjanislam_portrait.png', ''),
    './src/assets/images/sayedramjanislam_portrait.png'
  );
  assert.equal(sanitizeUrl('data:image/jpeg;base64,abc123', ''), 'data:image/jpeg;base64,abc123');
});

test('sanitizeSectionData clamps numeric ranges and trims strings safely', () => {
  const skills = sanitizeSectionData('skills', {
    kicker: '  Capabilities  ',
    items: [
      { id: 'react', name: '  React  ', level: 150, category: 'Front-End', note: 'UI library' },
      { id: 'css', name: 'CSS', level: -20, category: 'Front-End', note: 'Styling' },
    ],
  });
  assert.equal(skills.kicker, 'Capabilities');
  assert.equal(skills.items[0].name, 'React');
  assert.equal(skills.items[0].level, 100);
  assert.equal(skills.items[1].level, 0);

  const testimonials = sanitizeSectionData('testimonials', {
    items: [
      {
        project: 'Storefront',
        quote: 'Fast delivery and clean code.',
        authorName: 'Nadia Karim',
        authorRole: 'CEO · Karim Co',
      },
    ],
  });
  assert.equal(testimonials.items[0].initials, 'NK');
});

test('mergeSiteContent overrides only targeted sections and preserves defaults', () => {
  const merged = mergeSiteContent(DEFAULT_SITE_CONTENT, {
    hero: {
      headlineHighlight: 'Ramjan Studio',
      location: 'Dhaka, Bangladesh',
    },
  });
  assert.equal(merged.hero.headlineHighlight, 'Ramjan Studio');
  assert.equal(merged.hero.location, 'Dhaka, Bangladesh');
  assert.equal(merged.hero.primaryCtaLabel, DEFAULT_SITE_CONTENT.hero.primaryCtaLabel);
  assert.equal(merged.contact.email, DEFAULT_SITE_CONTENT.contact.email);
});

test('parseExportedBackup validates JSON payloads cleanly', () => {
  const validJson = JSON.stringify({
    site: { brandWordmark: 'Ramjan Digital' },
    contact: { email: 'hello@ramjan.dev' },
  });
  const parsed = parseExportedBackup(validJson);
  assert.equal(parsed.site.brandWordmark, 'Ramjan Digital');
  assert.equal(parsed.contact.email, 'hello@ramjan.dev');
  assert.equal(parsed.services.items.length, DEFAULT_SITE_CONTENT.services.items.length);

  assert.throws(() => parseExportedBackup('not-json'), /Invalid JSON/);
  assert.throws(() => parseExportedBackup('{"unknown": {}}'), /No recognizable website sections/);
});

test('BANGLA_SITE_CONTENT matches DEFAULT_SITE_CONTENT structure and preserves canonical links', () => {
  for (const id of SECTION_IDS) {
    assert.ok(BANGLA_SITE_CONTENT[id], `Missing Bangla content for section: ${id}`);
  }
  assert.equal(BANGLA_SITE_CONTENT.services.items.length, DEFAULT_SITE_CONTENT.services.items.length);
  assert.equal(BANGLA_SITE_CONTENT.skills.items.length, DEFAULT_SITE_CONTENT.skills.items.length);
  assert.equal(BANGLA_SITE_CONTENT.portfolio.items.length, DEFAULT_SITE_CONTENT.portfolio.items.length);
  assert.equal(BANGLA_SITE_CONTENT.experience.items.length, DEFAULT_SITE_CONTENT.experience.items.length);
  assert.equal(BANGLA_SITE_CONTENT.testimonials.items.length, DEFAULT_SITE_CONTENT.testimonials.items.length);

  assert.equal(BANGLA_SITE_CONTENT.contact.email, DEFAULT_SITE_CONTENT.contact.email);
  assert.equal(BANGLA_SITE_CONTENT.contact.linkedinUrl, DEFAULT_SITE_CONTENT.contact.linkedinUrl);
  assert.equal(BANGLA_SITE_CONTENT.contact.upworkUrl, DEFAULT_SITE_CONTENT.contact.upworkUrl);

  assert.equal(toBanglaDigits('168'), '১৬৮');
  assert.equal(toBanglaDigits('2026'), '২০২৬');
  assert.equal(normalizeLanguage('bn'), 'bn');
  assert.equal(normalizeLanguage('Bangla'), 'bn');
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage('fr'), 'en');
  assert.equal(getUiStrings('bn').allFilter, UI_STRINGS.bn.allFilter);
});
