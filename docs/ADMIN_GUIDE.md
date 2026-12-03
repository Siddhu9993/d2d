# Dream2Dev Admin CMS Guide

## 1. Creating the First Administrator

Public registration is permanently disabled. Create administrator accounts securely via the Artisan CLI:

```bash
php artisan admin:create
```

The command prompts interactively for:

- Administrator display name
- Email address (duplicate emails are rejected)
- Password (minimum 12 characters, mixed case, number, and symbol; never echoed or logged)
- Password confirmation
- Immediate active/inactive status

## 2. Signing In & Two-Factor Authentication (TOTP)

- **Admin Login URL:** `/admin/login`
- **Dashboard URL:** `/admin`
- **Security & 2FA Settings:** `/admin/security`

### Enabling 2FA

1. Open **Security & 2FA** (`/admin/security`).
2. Click **Enable 2FA** to generate an encrypted TOTP secret and QR code.
3. Scan the QR code with Google Authenticator, 1Password, or any RFC 6238 authenticator app.
4. Enter the 6-digit verification code to activate 2FA and view your 8 single-use recovery codes.
5. Save or download the recovery codes immediately (they are displayed only once and stored as encrypted bcrypt hashes).

### Disabling 2FA

- Disabling 2FA requires **both** your current account password and a valid 6-digit authenticator code (or unused recovery code).

## 3. Dashboard (`/admin`)

Displays real-time database-derived metrics from MongoDB:

- Active enquiries total and pipeline counts (`new`, `contacted`, `interested`, `converted`, `rejected`)
- Enquiries grouped by course title snapshot
- Course catalog counts (`total`, `published`, `featured`) and YouTube video counts (`total`, `visible`, `featured`)
- Date range filtering (`date_from`, `date_to`)
- Recent enquiries and recent admin activity logs

## 4. Enquiry Management (`/admin/enquiries`)

- Search enquiries by student name, email, or phone number.
- Filter by status, course, date range, or archived status.
- Open `/admin/enquiries/{id}` to inspect student details, historical course title snapshot, update pipeline status + optional follow-up timestamp, add private internal admin notes, review enquiry audit history, archive/restore, or permanently delete.

## 5. Course Management (`/admin/courses`)

- Create, edit, publish/unpublish, feature/unfeature, and delete courses.
- Manage title, unique URL slug, category, difficulty (`Beginner`, `Intermediate`, `Advanced`), description, technologies, syllabus summary, learning outcomes, prerequisites, display sort order, and thumbnail (image upload or safe URL).
- Only **published** courses appear on `/courses`, `/courses/{slug}`, the contact enquiry dropdown, and `/sitemap.xml`.

## 6. YouTube Video Management (`/admin/videos`)

- Add, edit, toggle visibility, feature, order, and delete videos.
- Accepts validated YouTube URLs only (`youtube.com`, `youtu.be`), extracts `youtube_id` cleanly, enforces uniqueness, and embeds strictly via `youtube-nocookie.com`.

## 7. Mentor Profile (`/admin/mentor`)

- Update Siddhesh Thorat's name, designation, biography, profile portrait (upload or URL), expertise tags, verified highlights, and social links. Changes invalidate the public cache and reflect immediately on `/mentor` and `/`.

## 8. Website Content & SEO Settings (`/admin/settings`)

- Manage brand tagline, hero headline/subheadline, About story, mission, vision, teaching philosophy, contact details, social URLs, footer text, and default SEO / Open Graph metadata (`seo_title`, `seo_description`, `seo_og_image_url`).

## 9. Activity Logs (`/admin/activity-logs`)

- Read-only audit trail recording authentication events, 2FA updates, enquiry actions, and CMS edits with search, action-prefix, and date filters. Passwords, OTPs, and secrets are never logged.
