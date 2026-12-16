# Security Specification — Sayed Ramjan Islam Portfolio CMS

## 1. Data Invariants & Master Source of Truth
1. **Default-Deny Catch-All**: Every path not explicitly matched is denied for both read and write.
2. **Site Sections (`/site_sections/{sectionId}`)**:
   - Only the 9 canonical section IDs (`site`, `hero`, `about`, `services`, `skills`, `portfolio`, `experience`, `testimonials`, `contact`) are valid.
   - All published sections have `isPublic == true` so visitors can read and list them without accessing any private data.
   - Only a verified Admin (`email_verified == true` AND either bootstrapped owner email or `/admins/{uid}` entry) can create, update, or delete section documents.
   - `updatedBy` must equal `request.auth.uid`, `sectionId` must match the path variable and remain immutable on update, and `updatedAt` must equal `request.time`.
3. **Client Inquiries (`/inquiries/{inquiryId}`) — Strict PII Isolation**:
   - Contains visitor PII (`name`, `email`, `brief`).
   - Visitors may ONLY `create` a strictly validated inquiry with `status == 'new'`, valid regex/length bounds, and `createdAt == request.time && updatedAt == request.time`.
   - Visitors and non-admin signed-in users are strictly denied `get`, `list`, `update`, and `delete`.
   - Verified Admins may `get`, `list`, `update` (only `status` and `updatedAt`, keeping `createdAt` and client fields immutable), and `delete`.
4. **Admins (`/admins/{adminUid}`)**:
   - Client writes (`create`, `update`, `delete`) and `list` are permanently denied to prevent self-assigned privilege escalation.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Section Overwrite**: Anonymous user attempts `setDoc(/site_sections/hero, ...)` -> DENIED.
2. **Unverified Admin Email Spoof**: Signed-in user with `email: 'itramjanislam@gmail.com'` and `email_verified: false` attempts write -> DENIED.
3. **Non-Admin Authenticated User Section Edit**: Regular signed-in user (`other@example.com`, `email_verified: true`) attempts write to `/site_sections/about` -> DENIED.
4. **Shadow Field Injection on SiteSection**: Admin attempts to write `{ ..., isVerified: true }` (ghost key) to `/site_sections/hero` -> DENIED (`hasOnly`).
5. **Invalid Section ID Poisoning**: Admin attempts to write to `/site_sections/../../evil` or `/site_sections/unknown_section` -> DENIED (`isValidId` & `isValidSectionId`).
6. **Client Timestamp Forgery on SiteSection**: Admin sets `updatedAt` to a past timestamp instead of `request.time` -> DENIED.
7. **Section ID Mismatch / Mutation**: Admin writes `sectionId: 'about'` inside `/site_sections/hero` -> DENIED.
8. **Inquiry PII Read Leak**: Regular authenticated non-admin user attempts `get` or `list` on `/inquiries/{id}` -> DENIED.
9. **Inquiry Shadow Field Injection**: Visitor submits inquiry with extra field `{ role: 'admin' }` -> DENIED (`hasOnly`).
10. **Inquiry Terminal Status Pre-Forge**: Visitor submits inquiry with `status: 'replied'` instead of `'new'` -> DENIED.
11. **Inquiry Value Poisoning / Denial of Wallet**: Visitor submits a 50KB `brief` (> 2000 chars) or invalid email -> DENIED.
12. **Self-Assigned Admin Escalation**: Authenticated user attempts `create` on `/admins/{request.auth.uid}` with `{ role: 'admin' }` -> DENIED.
