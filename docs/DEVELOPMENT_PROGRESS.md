# Dream2Dev — Development Progress

**Brand:** Dream2Dev (`Learn. Build. Grow.`)  
**Founder & Mentor:** Siddhesh Thorat  
**Stack:** Laravel 13 (`v13.45.0`) • PHP 8.5 (`8.5.9`) • React 19 (`19.2.0`) • TypeScript • Inertia.js 3 (`v3.8.0` / `@inertiajs/react v3.x`) • Tailwind CSS 4 • shadcn/ui • Motion (`motion/react`) • Lucide React • MongoDB Atlas (`mongodb/laravel-mongodb v5.12.2`, `ext-mongodb 2.5.9`) • Vite (`vite-plus`) • PHPUnit 12

---

## Phase Status

| Phase     | Scope                                                                                           | Status                       |
| --------- | ----------------------------------------------------------------------------------------------- | ---------------------------- |
| Phase 1   | Foundation, environment, MongoDB Atlas connectivity, project structure & branding system        | Completed                    |
| Phase 2   | Public Website (`/`, `/about`, `/mentor`, `/courses`, `/courses/{slug}`, `/videos`, `/contact`) | Completed                    |
| Phase 2.1 | UI/UX & Mobile Responsiveness Refinement (`320px`–`1440px`, `clamp()`, content accuracy)        | Completed                    |
| Phase 3   | Backend MongoDB models, indexes, repositories, services, enquiry submission & validation        | Completed                    |
| Phase 4   | Admin Authentication (`/admin/login`, admin authorization, 2FA, dashboard)                      | Completed                    |
| Phase 5   | Admin CMS (enquiries, courses, YouTube videos, mentor profile, site settings)                   | Completed                    |
| Phase 6   | Complete System Integration (CMS-backed public website, caching, upload validation)             | Completed                    |
| Phase 7   | Production Readiness (security, performance, SEO, accessibility, error handling & docs)         | Completed                    |
| Phase 8   | Comprehensive Testing, Security Audit & QA Certification                                        | Blocked (Atlas IP Allowlist) |

---

## Phase 1 Summary (Foundation)

- Verified local toolchain: PHP `8.5.9`, Composer `2.10.2`, Node.js `v26.5.1`, npm `11.17.0`.
- Compiled and enabled `ext-mongodb` (`2.5.9`) for PHP 8.5 via PECL.
- Scaffolded `laravel/react-starter-kit` (`dev-main`) providing Laravel `13.45.0`, Inertia.js `3.8.0` (`@inertiajs/react ^3.0.0`), React `19.2.0`, TypeScript, Tailwind CSS 4, `shadcn/ui`, `laravel/fortify`, `laravel/pint`, `larastan/larastan`, and PHPUnit `12.5.45`.
- Installed `mongodb/laravel-mongodb` (`5.12.2`) and `motion` (`motion/react` for React 19).
- Configured MongoDB Atlas as the default database, cache, session, and queue driver (`config/database.php`, `config/cache.php`, `config/queue.php`, `phpunit.xml`), removed `database/database.sqlite`, and excluded `.env` and `atlas-credentials.env` in `.gitignore`.
- Verified MongoDB Atlas connectivity and BSON `ObjectId` persistence via `tests/Feature/MongoDbConnectivityTest.php`.
- Established modular backend & frontend folder architecture and integrated `public/images/dream2dev-logo.jpg` with the global dark-navy/electric-blue/cyan branding tokens.

---

## Phase 2 Summary (Public Website)

- **Backend Public Routing & Services:**
    - Created `App\Support\YoutubeUrl` for strict YouTube URL parsing, host/ID validation, `youtube-nocookie.com` embed generation, and thumbnail URL generation.
    - Created `App\Services\PublicCatalogService` providing structured initial content for site settings, Siddhesh Thorat's mentor profile (no invented achievements/stats), all 9 initial courses, and validated YouTube lectures from `@dream_2_dev` (ready for MongoDB repository backing in Phase 3).
    - Created public Inertia controllers (`HomeController`, `AboutController`, `MentorController`, `CourseController`, `VideoController`, `ContactController`), shared `brand` props in `HandleInertiaRequests`, and mapped `/`, `/about`, `/mentor`, `/courses`, `/courses/{slug}`, `/videos`, and `/contact` in `routes/web.php`.
- **Frontend Public Layout, Components & Pages:**
    - Built `PublicLayout`, `PublicNavbar` (with responsive mobile drawer), `PublicFooter`, `SectionHeading`, `CourseCard`, `VideoCard`, `VideoPlayerModal`, `EnquiryForm` (client-side validation preview without faking Phase 3 DB persistence), `Textarea`, and `resources/js/lib/youtube.ts`.
    - Built all 7 public pages (`public/home`, `public/about`, `public/mentor`, `public/courses/index`, `public/courses/show`, `public/videos`, `public/contact`) strictly adhering to Dream2Dev's `#0D0D1B`, `#0070F8`, `#00B8F8`, `#151729`, `#1D2340` palette and zero public admin/login links.
- **Verification:**
    - Added `tests/Unit/YoutubeUrlTest.php` and `tests/Feature/PublicPagesTest.php`.
    - Passed `vp check`, `tsc --noEmit`, Laravel Pint, PHPStan (level 7), Vite production build (`vp build`), PHPUnit tests (`16` tests, `170` assertions), and headless Chrome screenshot inspection across desktop and mobile viewports.

---

## Phase 2.1 Summary (UI/UX & Mobile Responsiveness Refinement)

- **Mobile Responsiveness (`320px`–`1440px`):**
    - Applied `clamp()` fluid typography across the hero headline, section headings, mentor heading, and course detail headings, plus `min-w-0`, wrapping CTA/card action rows, and `overflow-x: clip` safeguards.
    - Verified all 7 public routes across 8 viewports (`320px`, `360px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1440px`) via headless Chrome DevTools Protocol (`56` layout checks) with `0` horizontal overflow issues and `0` console errors.
- **Content Accuracy & Page Refinements:**
    - Removed unconfirmed course durations, unverified `"100%"` / `"1-on-1"` claims, and unconfigured contact email/location fallbacks from `PublicCatalogService` and `home.tsx` / `contact.tsx`.
    - Added `learning_outcomes` and `prerequisites` to the `Course` model/type and rendered both sections on `/courses/{slug}`.
    - Added a 3-stage **Learn → Build → Grow** visual journey to `/about` and iframe loading indicator to `/videos`.
    - Removed the temporary Phase 2 readiness banner from `EnquiryForm`, added loading state, accessible field-level validation alerts, and a privacy/consent notice while preserving honest pre-Phase-3 submission messaging.
- **Verification:**
    - Passed `vp check`, `tsc --noEmit`, Laravel Pint, PHPStan (`0` errors), `vp build`, and PHPUnit (`16` tests, `177` assertions).
    - Updated desktop and mobile screenshots saved in `docs/screenshots/`.

---

## Phase 3 Summary (Backend & MongoDB Atlas Integration)

- **MongoDB Models, BSON ObjectIds & Indexes:**
    - Implemented all 8 MongoDB collections (`admin_users`, `enquiries`, `courses`, `youtube_videos`, `mentor_profiles`, `site_settings`, `enquiry_notes`, `activity_logs`) using `MongoDB\Laravel\Eloquent\Model` and `MongoDB\Laravel\Auth\User`.
    - Added `App\Casts\NullableObjectId`, `App\Relations\ObjectIdHasMany`, `App\Support\SafeUrl`, `App\Repositories\MongoDB\MongoIndexManager`, and `php artisan mongodb:indexes`.
- **Repository, Service & Policy Layer:**
    - Created 8 repository interfaces (`app/Repositories/Contracts/`), 8 MongoDB implementations (`app/Repositories/MongoDB/`), and bound them in `RepositoryServiceProvider`.
    - Implemented `CourseService`, `YouTubeService`, `MentorService`, `SiteSettingsService`, `EnquiryService`, and `ActivityLogService`, plus authorization policies (`CoursePolicy`, `EnquiryPolicy`, `EnquiryNotePolicy`, `YoutubeVideoPolicy`, `MentorProfilePolicy`, `SiteSettingPolicy`, `ActivityLogPolicy`).
    - Connected all public Inertia controllers and `HandleInertiaRequests` to the MongoDB-backed services.
- **Seeders & Student Enquiry Integration:**
    - Implemented idempotent seeders (`SiteSettingSeeder`, `MentorProfileSeeder`, `CourseSeeder`, `YoutubeVideoSeeder`, `DatabaseSeeder`) using `firstOrCreate` without overwriting admin-managed content.
    - Connected `EnquiryForm.tsx` (`useForm`) to `POST /enquiries` (`StoreEnquiryRequest`, `EnquiryController`, `throttle:enquiry` rate limiting, honeypot check, published-course validation, historical `course_title`/`course_slug` snapshots, 24-hour `dedup_hash` duplicate protection, and `activity_logs` audit entries).
- **Verification:**
    - Verified Atlas TLSv1.3 handshake (`Verify return code: 0`), PHP driver `ping`, index creation across all 8 collections, idempotent double-seeding (`9` courses, `8` videos, `1` mentor profile, `1` site settings), and live browser-to-Atlas enquiry persistence (`status: "new"`, BSON `ObjectId` `course_id`, `activity_logs` entry) with cleanup.
    - Passed Laravel Pint, PHPStan (`0` errors), `vp check`, `tsc --noEmit`, `vp build` (`1.91s`), and PHPUnit (`28` tests, `324` assertions).

---

## Phase 4 Summary (Secure Admin Authentication & TOTP 2FA)

- **Dedicated MongoDB Guard & Disabled Registration:**
    - Configured the dedicated `admin` session guard and `admins` provider (`App\Models\AdminUser` on MongoDB `admin_users`) in `config/auth.php` and `config/fortify.php`.
    - Called `Fortify::ignoreRoutes()`, removed starter-kit `/login`, `/register`, `/dashboard`, and `/settings/*` routes and views, and preserved all Phase 3 public routes and student enquiry persistence.
- **Admin Middleware, Services & Artisan Command:**
    - Added `EnsureAdminAuthenticated` (`admin.auth`) and `RedirectIfAdminAuthenticated` (`admin.guest`) middleware enforcing authenticated sessions and active-account (`is_active` + `admin`/`super_admin` role) checks, returning `401`/`403` for JSON requests or safe `/admin/login` redirects.
    - Added `AdminAuthService`, `AdminTwoFactorService` (`PragmaRX\Google2FA` + `BaconQrCode` `SvgImageBackEnd` + encrypted secrets + hashed single-use recovery codes), and `php artisan admin:create` interactive CLI command with strong password rules, duplicate-email protection, and active/inactive selection.
    - Configured dedicated rate limiters (`admin-login`, `admin-two-factor`) and audit logging (`activity_logs`) across login attempts, logouts, 2FA enrollment/confirmation/disabling, recovery-code regeneration, and blocked inactive access.
- **Admin UI (`/admin/login`, `/admin/two-factor-challenge`, `/admin`, `/admin/security`):**
    - Built `AdminLayout`, `admin/auth/login.tsx`, `admin/auth/two-factor-challenge.tsx`, `admin/dashboard.tsx` (security overview + clearly marked Phase 5 CMS roadmap placeholders), and `admin/security.tsx` (QR setup, OTP confirmation, one-time recovery codes copy/download/regenerate, password+OTP 2FA disable form, and security audit log) in the Dream2Dev dark navy and blue-cyan theme.
- **Verification:**
    - Added and passed `AdminCreateCommandTest`, `AdminAuthTest`, and `AdminTwoFactorTest` alongside Phase 3 tests (`45` tests, `521` assertions passing against MongoDB Atlas `dream2dev_test`).
    - Passed Laravel Pint, PHPStan (`0` errors), `vp check`, `tsc --noEmit`, and `vp build` (`1.00s`).

---

## Phase 5, 6 & 7 Summary (Admin CMS, Complete Integration & Production Readiness)

- **Phase 5 — Admin Dashboard & CMS:**
    - Replaced dashboard placeholders with live MongoDB-derived enquiry pipeline counts, course enquiry breakdowns, catalog/video counts, date-range filtering, and recent enquiries/activity.
    - Implemented full paginated, filtered CRUD and workflow management for **Enquiries** (`/admin/enquiries`, status updates, follow-up dates, private internal notes, archive/restore, history), **Courses** (`/admin/courses`, unique slug validation, publish/feature toggles, image upload + URL support), **YouTube Videos** (`/admin/videos`, strict YouTube ID/URL validation, visibility/feature toggles), **Mentor Profile** (`/admin/mentor`), **Site & SEO Settings** (`/admin/settings`), and read-only **Activity Logs** (`/admin/activity-logs`).
- **Phase 6 — Complete Public-to-CMS Integration:**
    - Connected all public pages (`/`, `/about`, `/mentor`, `/courses`, `/courses/{slug}`, `/videos`, `/contact`) to CMS-managed MongoDB records with automatic cache invalidation on model/service updates so CMS edits reflect immediately without stale data.
    - Preserved Phase 3 enquiry validation, honeypot, duplicate protection, and rate limiting, with zero public admin/login links.
- **Phase 7 — Production Readiness:**
    - Added `<SeoHead />` (meta description, canonical link, Open Graph, Twitter cards), dynamic `/sitemap.xml` (`SitemapController`), `/admin` disallow rules in `public/robots.txt`, refined composite MongoDB indexes (`MongoIndexManager`), and custom branded Inertia error pages (`resources/js/pages/errors/error.tsx` via `bootstrap/app.php`) for production environments.
    - Created/updated `docs/ENVIRONMENT.md`, `docs/ADMIN_GUIDE.md`, `docs/DEPLOYMENT.md`, and `docs/DEVELOPMENT_PROGRESS.md`.

---

## Phase 8 Audit Summary (Testing & Security Audit)

- **Connectivity Diagnosis:**
    - DNS SRV resolved 3 Atlas shards (`ac-xhbpv27-shard-00-{00,01,02}.zwm39ja.mongodb.net:27017`), `phpunit.xml` targets `dream2dev_test`, and `.env` credentials are present.
    - OpenSSL TLS check against shard `00-00` returned `SSL alert number 80 (tlsv1 alert internal error)` because the rotated public IP (`152.58.33.136`) is not currently in the Atlas Network Access allowlist.
- **Security & Code Fixes Applied:**
    - Added write-time `SafeUrl::sanitizeHttpUrl()` handling for `thumbnail_url` inside `YouTubeService::updateVideo()`.
    - Bounded regex search inputs to `100` characters (`80` for action prefix) in `MongoEnquiryRepository` and `MongoActivityLogRepository`.
- **Independent Verification Results (After Final Edit):**
    - `./vendor/bin/phpunit tests/Unit`: Passed (`4` tests, `13` assertions).
    - Laravel Pint (`composer lint:check`): Passed.
    - PHPStan (`composer types:check`, level 7): Passed (`0` errors).
    - Frontend (`npm run check`, `npm run types:check`, `npm run build`): Passed (`69` files linted, `0` TS errors, `2704` modules built in `1.04s`).
    - Feature / MongoDB / Browser E2E tests (`php artisan mongodb:indexes`, `php artisan test`, live CDP responsive audit): **Blocked** pending addition of `152.58.33.136/32` to MongoDB Atlas Network Access.

---

## Homepage Redesign & Founder Photo Integration

- **Official Founder Portrait (`public/images/founder-siddhesh.jpg`):**
    - Integrated Siddhesh Thorat's official portrait wearing the black Dream2Dev hoodie across the **Homepage Hero**, **Homepage Founder/Mentor Introduction**, **About Page** (`about.tsx`), and **Mentor Page** (`mentor.tsx`) using `object-cover object-top` with `#00B8F8`/30 framing and zero text overlays obscuring the face or hoodie logo.
- **Homepage Sections (`resources/js/pages/public/home.tsx`):**
    - Structured with Hero + Founder Portrait, Verified Learning Overview (`9` tracks, domain count, `Marathi + English`, `@dream_2_dev`), Featured Courses, All Curriculum Tracks & Categories, Founder/Mentor Introduction, Why Dream2Dev + Learn → Build → Grow Progression, Featured YouTube Walkthroughs, Mission & Vision, Interactive FAQ, and Student Enquiry CTA.
- **Verification Status:**
    - Passed `vp check`, `tsc --noEmit`, `./vendor/bin/pint --test`, `composer types:check` (`phpstan` `0` errors), `./vendor/bin/phpunit tests/Unit` (`4` tests, `13` assertions), and `vp build` (`990ms`).
    - `PublicPagesTest.php` and live responsive browser verification remain **blocked locally** by the rotated public IP (`152.58.33.136`) not being allowlisted on MongoDB Atlas (`-9838` TLS handshake failure).

---

## Complete Light-Theme Frontend Redesign & Transparent Founder Cutout

- **Transparent Founder Cutout (`public/images/founder-siddhesh-cutout.png`):**
    - Extracted a transparent-background PNG (`852x1280`) from `public/images/founder-siddhesh.jpg` using Apple Vision person segmentation (`VNGeneratePersonSegmentationRequest`), preserving Siddhesh Thorat's face, hairstyle, proportions, and black Dream2Dev hoodie intact while removing the black studio background.
- **Light-Theme Design System & Public Shell:**
    - Updated `resources/views/app.blade.php` and `resources/css/app.css` so public routes render in the light editorial theme (`#F5F7FC` background, `#FFFFFF` surfaces, `#E5EAF2` borders, `#111827` primary text, `#64748B` secondary text, `#0070F8` / `#00B8F8` Dream2Dev accents) while preserving the dark theme on `/admin*` routes.
    - Updated `BrandLogo.tsx` (`theme="light"` support), `PublicLayout.tsx`, `PublicNavbar.tsx`, `PublicFooter.tsx`, `SectionHeading.tsx`, `CourseCard.tsx`, `VideoCard.tsx`, `VideoPlayerModal.tsx`, `EnquiryForm.tsx`, and `errors/error.tsx`.
- **Official SVG Technology Brand Icons (`resources/js/components/public/TechIcons.tsx`):**
    - Added custom SVG brand icons for Java, C++, Flutter, Dart, Python, React, JavaScript, PHP, Laravel, SQL, Git, Linux, AI, DSA, Data Analytics, and System Design, plus `TechIconTile` and `getTechKeyForCourse`.
- **Redesigned Public Pages:**
    - `resources/js/pages/public/home.tsx`: Implemented the 12-section light-theme layout (Navigation, Hero with `founder-siddhesh-cutout.png` + circular backdrop + floating tech tiles, About Dream2Dev, Learning Tracks, Featured Courses with search/category filtering, Why Learn With Dream2Dev, Founder & Mentor section with distinct cutout composition, YouTube & Learning Videos, Learn → Build → Grow Learning Approach, FAQ Accordion, Final CTA, and Footer) with `motion/react` scroll reveals and `prefers-reduced-motion` support.
    - `resources/js/pages/public/about.tsx`, `mentor.tsx`, `courses/index.tsx`, `courses/show.tsx`, `videos.tsx`, and `contact.tsx`: Redesigned to match the light-theme editorial system while preserving all Inertia props, search/filter logic, and enquiry submission/validation/rate-limiting.
- **Verification Results:**
    - `npm run check` (`vp check`): Passed (`80` files formatted, `70` files linted, `0` errors).
    - `npm run types:check` (`tsc --noEmit`): Passed (`0` errors).
    - `CACHE_STORE=array npm run build` (`vp build`): Passed (`2705` modules transformed in `837ms`).
    - `./vendor/bin/pint --test`: Passed.
    - `CACHE_STORE=array ./vendor/bin/phpstan analyse`: Passed (`0` errors).
    - `MONGODB_URI=mongodb://127.0.0.1:27017 ./vendor/bin/phpunit`: Passed (`49` tests, `49` passed, `600` assertions).
    - Live Chrome DevTools responsive browser QA (`320px`–`1440px`) could not connect because Chrome remote debugging (`DevToolsActivePort`) was not active in the running Chrome instance.

---

## Complete Website UI/UX & Functionality Enhancement (Phases 1–14)

- **Strict Enquiry-Based Platform:**
    - Preserved the strictly enquiry-based educational platform model (no LMS, student login/accounts, enrollment, progress tracking, or invented fees/testimonials).
- **Advanced Student Enquiry System & Email Notifications:**
    - Extended `Enquiry` (`reference_code` `D2D-YYYYMMDD-XXXX`, `education`, `experience_level`, `preferred_mode`, `preferred_contact_method`, `source_page`, `status_history`, and statuses including `follow_up_required`, `closed`, `not_interested`).
    - Added `EnquiryAcknowledgementMail` and `AdminNewEnquiryMail` with graceful `try/catch` dispatch, plus CSV export (`/admin/enquiries/export`) and sort (`newest`/`oldest`) filtering.
    - Added `WhatsAppFloatingButton` (renders only when `whatsapp_number` is configured in Site Settings).
- **New Content Modules & Public Pages:**
    - Added MongoDB models, repositories, services, admin CRUD controllers, and public pages for **Testimonials** (`/admin/testimonials`), **FAQs** (`/admin/faqs`, seeded via `FaqSeeder`), **Technical Blog** (`/blog`, `/blog/{slug}`, `/admin/blog`, seeded via `BlogPostSeeder`), **Contact Messages** (`/contact-messages`, `/admin/messages`), and **Legal Pages** (`/privacy-policy`, `/terms-and-conditions`).
    - Added `SecurityHeaders` middleware, JSON-LD structured data, and optional GA4 / Google Search Console meta support in `SeoHead.tsx` and `AdminSiteSettingsController`.
    - Added course deletion guard in `AdminCourseController::destroy` when enquiries reference the course, and `practical_projects` serialization in `CourseService`.
    - Enhanced `admin/dashboard.tsx` with `enquirySourceBreakdown`, `enquiryDailyTrend`, and `upcomingFollowUps` analytics.
- **Verification Results:**
    - `npm run check` (`vp check`): Passed (`96` files formatted, `86` files linted, `0` errors).
    - `npm run types:check` (`tsc --noEmit`): Passed (`0` errors).
    - `CACHE_STORE=array npm run build` (`vp build`): Passed (`2720` modules transformed in `902ms`).
    - `./vendor/bin/pint --test`: Passed.
    - `CACHE_STORE=array ./vendor/bin/phpstan analyse --memory-limit=512M`: Passed (`0` errors).
    - `MONGODB_URI=mongodb://127.0.0.1:27017 ./vendor/bin/phpunit`: Passed (`53` tests, `53` passed, `640` assertions).
