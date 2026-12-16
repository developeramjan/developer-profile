import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PORTFOLIO_DATA,
  SKILLS_DATA,
  filterPortfolioItems,
  filterSkills,
  formatLiveClock,
  getNextPortfolioIndex,
  hasValidationErrors,
  mapProjectToService,
  validateInquiryForm,
} from './logic.js';
import { BANGLA_SITE_CONTENT, UI_STRINGS } from './contentBn.js';

test('formatLiveClock formats UTC timestamps accurately for Asia/Dhaka (UTC+6)', () => {
  const morningDhaka = formatLiveClock(new Date('2026-06-15T00:05:09Z'), 'Asia/Dhaka');
  assert.equal(morningDhaka.full, '06:05:09 AM');

  const noonDhaka = formatLiveClock(new Date('2026-06-15T06:00:00Z'), 'Asia/Dhaka');
  assert.equal(noonDhaka.full, '12:00:00 PM');

  const midnightDhaka = formatLiveClock(new Date('2026-06-15T18:30:45Z'), 'Asia/Dhaka');
  assert.equal(midnightDhaka.full, '12:30:45 AM');
});

test('filterPortfolioItems returns full set for All and matching category otherwise', () => {
  assert.equal(filterPortfolioItems(PORTFOLIO_DATA, 'All').length, 6);

  const ecommerce = filterPortfolioItems(PORTFOLIO_DATA, 'E-Commerce');
  assert.equal(ecommerce.length, 1);
  assert.equal(ecommerce[0].id, 'aethel-shopify-store');

  const dev = filterPortfolioItems(PORTFOLIO_DATA, 'Web Development');
  assert.equal(dev.length, 2);
});

test('filterSkills filters skills cleanly by category', () => {
  assert.equal(filterSkills(SKILLS_DATA, 'All').length, 8);
  const backend = filterSkills(SKILLS_DATA, 'Back-End & CMS');
  assert.deepEqual(
    backend.map((s) => s.name),
    ['PHP', 'MySQL', 'WordPress']
  );
});

test('getNextPortfolioIndex wraps cleanly forward and backward', () => {
  assert.equal(getNextPortfolioIndex(0, 6, 'next'), 1);
  assert.equal(getNextPortfolioIndex(5, 6, 'next'), 0);
  assert.equal(getNextPortfolioIndex(0, 6, 'prev'), 5);
  assert.equal(getNextPortfolioIndex(0, 0, 'next'), -1);
});

test('mapProjectToService resolves primary service from project metadata', () => {
  assert.equal(mapProjectToService(PORTFOLIO_DATA[0]), 'Shopify');
  assert.equal(mapProjectToService(PORTFOLIO_DATA[1]), 'WordPress');
  assert.equal(mapProjectToService(PORTFOLIO_DATA[3]), 'Wix');
  assert.equal(mapProjectToService(PORTFOLIO_DATA[5]), 'Digital Marketing');
});

test('validateInquiryForm catches missing/invalid fields and accepts valid submissions', () => {
  const invalid = validateInquiryForm({
    name: 'A',
    email: 'invalid-email',
    service: '',
    brief: 'Short',
  });
  assert.equal(hasValidationErrors(invalid), true);
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.service);
  assert.ok(invalid.brief);

  const valid = validateInquiryForm({
    name: 'Tariqul Hasan',
    email: 'tariq@khulnatrade.com',
    service: 'WordPress',
    brief: 'We need a fast corporate WordPress website with clear service pages.',
  });
  assert.equal(hasValidationErrors(valid), false);
});

test('Bangla filtering, service mapping, and validation work seamlessly', () => {
  const bnPortfolio = BANGLA_SITE_CONTENT.portfolio.items;
  assert.equal(filterPortfolioItems(bnPortfolio, 'সব', 'সব').length, 6);
  assert.equal(filterPortfolioItems(bnPortfolio, 'ই-কমার্স', 'সব').length, 1);

  const bnSkills = BANGLA_SITE_CONTENT.skills.items;
  assert.equal(filterSkills(bnSkills, 'সব', 'সব').length, 8);
  assert.equal(filterSkills(bnSkills, 'ফ্রন্ট-এন্ড', 'সব').length, 4);

  const bnServices = BANGLA_SITE_CONTENT.services.items;
  assert.equal(mapProjectToService(bnPortfolio[0], bnServices), 'শপিফাই');
  assert.equal(mapProjectToService(bnPortfolio[5], bnServices), 'ডিজিটাল মার্কেটিং');

  const bnErrors = validateInquiryForm(
    { name: 'ক', email: 'bad', service: '', brief: 'ছোট' },
    UI_STRINGS.bn.validation
  );
  assert.equal(bnErrors.name, UI_STRINGS.bn.validation.nameRequired);
  assert.equal(bnErrors.email, UI_STRINGS.bn.validation.emailInvalid);
  assert.equal(bnErrors.brief, UI_STRINGS.bn.validation.briefRequired);
});
