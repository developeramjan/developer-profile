import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rulesSource = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
const blueprint = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8')
);

test('firestore.rules enforces global default-deny and all blueprint collections', () => {
  assert.match(rulesSource, /rules_version\s*=\s*'2'/);
  assert.match(rulesSource, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);

  for (const collectionPath of Object.keys(blueprint.firestore)) {
    const cleanMatch = collectionPath.replace(/^\//, '');
    assert.ok(
      rulesSource.includes(`match /${cleanMatch}`),
      `Missing match block for ${collectionPath}`
    );
  }
});

test('Dirty Dozen security invariants are structurally enforced in firestore.rules', () => {
  // 1 & 2. Email spoofing prevention + verified admin gate
  assert.match(rulesSource, /request\.auth\.token\.email_verified == true/);
  assert.match(rulesSource, /itramjanislam@gmail\.com/);

  // 3 & 4. Shadow field prevention (hasOnly) on SiteSection and Inquiry
  assert.match(
    rulesSource,
    /data\.keys\(\)\.hasOnly\(\['sectionId', 'isPublic', 'data', 'updatedBy', 'updatedAt'\]\)/
  );
  assert.match(
    rulesSource,
    /data\.keys\(\)\.hasOnly\(\[\s*'refCode', 'name', 'email', 'service', 'budget', 'brief', 'status', 'createdAt', 'updatedAt'\s*\]\)/
  );

  // 5 & 6. Path ID hardening & strict server timestamps
  assert.match(rulesSource, /function isValidId\(id\)/);
  assert.match(rulesSource, /incoming\(\)\.updatedAt == request\.time/);
  assert.match(rulesSource, /incoming\(\)\.createdAt == request\.time/);

  // 7 & 8. PII isolation on inquiries (admin-only get & list)
  assert.match(rulesSource, /allow get: if isVerified\(\) && isValidId\(inquiryId\) && isAdmin\(\);/);
  assert.match(
    rulesSource,
    /allow list: if isVerified\(\) && existing\(\)\.status in \['new', 'replied', 'archived'\] && isAdmin\(\);/
  );

  // 9 & 10. Inquiry creation forces status == 'new' and updates lock immutable fields
  assert.match(rulesSource, /incoming\(\)\.status == 'new'/);
  assert.match(rulesSource, /affectedKeys\(\)\.hasOnly\(\['status', 'updatedAt'\]\)/);

  // 11. Blueprint length bounds synced verbatim into rules
  assert.ok(rulesSource.includes(`data.brief.size() <= ${blueprint.entities.Inquiry.properties.brief.maxLength}`));
  assert.ok(rulesSource.includes(`data.name.size() <= ${blueprint.entities.Inquiry.properties.name.maxLength}`));

  // 12. Admin escalation prevented
  assert.match(rulesSource, /match \/admins\/\{adminUid\}[\s\S]*?allow create, update, delete: if false;/);
});
