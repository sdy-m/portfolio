-- Sync profile, skills, and Alur / Alur Help case studies with static portfolio data

UPDATE profile
SET github_url = 'https://github.com/sdy-m',
    bio = 'I am a seasoned Software Developer with over 10 years of professional experience designing, building, and maintaining enterprise web applications and RESTful APIs. At Bestinet Sdn Bhd and previously at Ingeniworks, I have contributed to nationwide and government-critical platforms—including health screening systems for the Ministry of Health Malaysia (eCovid19, TAHSS), foreign workforce placement platforms (MiFPS for the Maldives, FWCMS), and disaster management systems for Telekom Malaysia and MCMC. I specialize in translating complex business requirements into intuitive UI/UX and resilient backend services using Java, Spring, Angular, and MySQL. Independently under SDY Works, I also design and ship cross-platform consumer software including Alur, a local-first, end-to-end encrypted timeline journal for Web PWA and Android.';

UPDATE skills
SET name = 'Java (Java 25 / 21)'
WHERE name = 'Java (Java 21 / 17)';

INSERT INTO skills (category_id, name, highlight, display_order) VALUES
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'React', TRUE, 10),
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'Tailwind CSS', FALSE, 11),
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'Astro', FALSE, 12),
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'PWA / Offline-First', FALSE, 13),
((SELECT id FROM skill_categories WHERE name = 'Database'), 'IndexedDB (Dexie.js)', FALSE, 5),
((SELECT id FROM skill_categories WHERE name = 'Database'), 'SQLite / Cloudflare D1', FALSE, 6),
((SELECT id FROM skill_categories WHERE name = 'Tools & Environment'), 'Vite & Vitest', FALSE, 8),
((SELECT id FROM skill_categories WHERE name = 'Cloud & Integration'), 'Cloudflare Pages & Workers', TRUE, 6),
((SELECT id FROM skill_categories WHERE name = 'Cloud & Integration'), 'Capacitor (Android)', FALSE, 7),
((SELECT id FROM skill_categories WHERE name = 'Cloud & Integration'), 'Web Crypto (E2EE)', FALSE, 8);

INSERT IGNORE INTO technologies (name, highlight) VALUES
('React 19', FALSE),
('Vite 8', FALSE),
('Tailwind CSS v4', FALSE),
('TipTap', FALSE),
('Dexie.js (IndexedDB)', FALSE),
('Web Crypto API', FALSE),
('PWA (Workbox)', FALSE),
('Capacitor Android', FALSE),
('Google Drive API (E2EE)', FALSE),
('Google Play Billing', FALSE),
('Vitest', FALSE),
('Astro 7', FALSE),
('Markdown / Zod', FALSE),
('Cloudflare Workers Static Assets', FALSE),
('GitHub Actions CI', FALSE);

UPDATE projects
SET featured = FALSE,
    display_order = 3,
    short_description = 'A professional developer portfolio demonstrating full-stack engineering practices with Angular 22, Spring Boot 4, MySQL 8, Flyway database migrations, and a Cloudflare Pages static + D1/Resend deployment target.',
    overview = 'Rather than being just a static resume page, this portfolio is itself an architectural demonstration of a production-ready web application. It features modern Angular standalone architecture on the frontend, decoupled API contracts, a Spring Boot 4 backend backed by MySQL 8 with Flyway versioning, and a dual-target Cloudflare Pages static + D1/Resend deployment mode. It highlights real technical decisions, clean code structure, and responsive design.',
    github_url = 'https://github.com/sdy-m/portfolio',
    live_url = 'https://portfolio.sdyworks.com'
WHERE slug = 'developer-portfolio';

INSERT INTO projects (
    slug, title, subtitle, short_description, featured, overview,
    architecture_summary, architecture_layers, main_features,
    technical_challenges, technical_decisions, lessons_learned,
    github_url, live_url, display_order
) VALUES (
    'alur',
    'Alur — Local-First Timeline Journal',
    'Local-First Cross-Platform Timeline Journal (Web PWA, iOS PWA & Android)',
    'A calm, distraction-free personal timeline journal built with React 19, TypeScript, TipTap, Dexie.js (IndexedDB), and Capacitor Android — featuring 100% offline-first persistence, optional PBKDF2/AES-256-GCM App Lock & encrypted backups, and zero-backend end-to-end encrypted Google Drive delta-sync.',
    TRUE,
    'Alur is a 100% local-first, client-side personal timeline journal with no custom backend server and no mandatory account, engineered to work offline forever. Optimized for calm, distraction-free long-form writing, it ships as a live Web and iOS Home Screen PWA at https://alur.sdyworks.com and as an Android app (com.sdyworks.alur, submitted for Google Play Closed Testing with Google Play Billing Alur Pro and production-verified Google OAuth branding). It is paired with a zero-JS user manual and trust hub at https://help.alur.sdyworks.com and protected by 103 Vitest + fake-indexeddb unit tests.',
    '100% client-side local-first architecture separating lightweight timeline metadata from full note bodies, paired with native Android capabilities and optional zero-backend E2EE Google Drive delta-sync.',
    '[{"layer":"Client UI & Rich Editor","tech":"React 19, TypeScript, Tailwind CSS v4, TipTap, Vite 8","details":"Code-split vertical timeline (Day and Global All views with CSS content-visibility: auto), distraction-free TipTap rich-text editor, native <dialog> modals, and zero-leak in-memory App Lock gating."},{"layer":"Local Persistence & Crypto","tech":"Dexie.js (IndexedDB), Web Crypto API (PBKDF2-SHA-256 & AES-256-GCM)","details":"Split db.entries metadata and db.entryContents bodies with derived plainText search, privacy-safe scrubbed tombstones, encrypted .json backups with Smart Merge, and non-extractable CryptoKey / AndroidKeyStore vault key persistence."},{"layer":"Platform & Native Layer","tech":"Vite PWA (Workbox), Capacitor 9 Android, Custom AlurNativePlugin (Java)","details":"Offline-capable Web & iOS Home Screen PWA plus native Android features: BiometricPrompt quick-unlock, FLAG_SECURE screen privacy, Storage Access Framework rolling auto-backups, Play Billing 9.1.0, and inexact AlarmManager daily reminders."},{"layer":"Optional E2EE Sync","tech":"Google Drive appDataFolder, Platform-Split OAuth (GIS / Android Credential Manager)","details":"Zero-backend end-to-end encrypted delta-sync using dual-wrapped key envelopes (passphrase + recovery code), ETag optimistic concurrency on manifest.enc, per-entry encrypted blobs, and conflict-copy / edit-beats-delete resolution."}]',
    '["100% offline-first Day and Global (All) vertical timeline with 7-day strip, monthly calendar, and Newest/Oldest sorting","Distraction-free TipTap rich-text editor with Markdown shortcuts, tags, moods, bookmarks, and non-destructive feature visibility toggles","Metadata-only and full-body offline search with debounced paginated results and contextual snippets","Zero-leak PBKDF2-SHA-256 App Lock with one-time recovery code, Android BiometricPrompt quick-unlock, and FLAG_SECURE screen privacy","Plain and AES-256-GCM encrypted .json backups with dry-run Smart Merge, Markdown/PDF book export, and Android SAF rolling auto-backups","Zero-backend E2EE Google Drive delta-sync with silent auto-sync, once-per-device vault key persistence, and cross-platform Pro entitlement","Cross-platform Web/iOS PWA and Google Play .aab build backed by 103 Vitest + fake-indexeddb unit tests and GitHub Actions CI"]',
    '[{"challenge":"Keeping mobile timeline scrolling and full-body offline search instantaneous across large multi-year archives without loading full note bodies into memory.","solution":"Separated lightweight db.entries metadata from db.entryContents bodies, stored derived plainText for search, and applied CSS content-visibility: auto on off-screen cards — benchmarked smoothly with 1,200+ entries."},{"challenge":"Preventing permanently deleted or 30-day purged entries from resurrecting during Smart Merge or multi-device sync without leaving private text on disk.","solution":"Implemented privacy-safe scrubbed tombstones that delete db.entryContents and clear title, preview, tags, and mood while preserving minimal tombstone metadata (id, deletedAt, updatedAt, purgedAt)."},{"challenge":"Building zero-backend E2EE sync across Web, iOS Safari PWA, and Android WebView without OAuth disallowed_useragent blocks or silent data overwrites.","solution":"Split OAuth between Google Identity Services on Web/iOS and native Android Credential Manager, wrapped SyncDataKey in dual passphrase + recovery envelopes, guarded manifest.enc with ETag optimistic concurrency, and enforced (Conflict copy) + edit-beats-delete resolution."}]',
    '["Chose 100% local-first Dexie.js (IndexedDB) with zero custom backend so user journals stay private, fast, and usable offline forever.","Used Capacitor 9 with a custom Java AlurNativePlugin to share one TypeScript/React codebase across Web PWA, iOS PWA, and Google Play Android while accessing native BiometricPrompt, SAF, Play Billing, and AlarmManager APIs.","Decoupled E2EE Drive Sync keys from per-device screen App Lock using dual-wrapped AES-256-GCM key envelopes and non-extractable CryptoKey / AndroidKeyStore storage.","Protected data integrity and crypto invariants with 103 automated Vitest + fake-indexeddb tests and GitHub Actions CI."]',
    '["Cross-platform PWAs and native WebViews require explicit platform branching — from Storage Access Framework vs. Web Share exports to unregistering service workers inside Capacitor builds and handling iOS visualViewport keyboard resizing.","Treating plain-English privacy and recovery documentation (hosted at help.alur.sdyworks.com) as first-class engineering work streamlines both Google OAuth brand verification and Play Store review."]',
    '',
    'https://alur.sdyworks.com',
    1
);

INSERT INTO projects (
    slug, title, subtitle, short_description, featured, overview,
    architecture_summary, architecture_layers, main_features,
    technical_challenges, technical_decisions, lessons_learned,
    github_url, live_url, display_order
) VALUES (
    'alur-help',
    'Alur Help — Zero-JS Documentation & Trust Hub',
    'Zero-JavaScript Static User Manual, Security Guide & Changelog (Astro 7)',
    'A calm, zero-client-JavaScript user manual and security trust hub for Alur hosted at help.alur.sdyworks.com — built with Astro 7, Tailwind CSS v4, Zod-validated Markdown content collections, self-hosted variable fonts, and strict CSP headers.',
    FALSE,
    'Alur Help serves as Alur''s official Play Store Support URL, Google OAuth Brand Verification home page, and plain-English manual for security-sensitive workflows such as App Lock vs. Sync recovery codes, .json restores, iPhone Home Screen installation, and shipped release notes. Engineered with zero client-side JavaScript, zero cookies, WCAG AA contrast in light and soft-dark modes, and CI checks asserting 0 bytes of first-party JavaScript.',
    'Build-time static site generation with zero client JavaScript, type-checked Markdown content collections, self-hosted variable fonts, and edge-enforced CSP headers on Cloudflare.',
    '[{"layer":"Content & Validation","tech":"Astro 7 Content Collections, Markdown, Zod","details":"Typed guides and changelog collections validated at build time so malformed frontmatter or unshipped release numbers cannot deploy."},{"layer":"Presentation & Accessibility","tech":"Custom Astro Layouts, Tailwind CSS v4, @fontsource-variable","details":"OS-theme light/soft-dark CSS tokens, self-hosted Latin variable fonts (Plus Jakarta Sans, Source Serif 4, JetBrains Mono), native <details> FAQ, and print-ready recovery guide stylesheets."},{"layer":"Edge Delivery & Security","tech":"Cloudflare Workers Static Assets, _headers CSP, GitHub Actions CI","details":"Deployed at help.alur.sdyworks.com with strict script-src ''none'' CSP, sitemap/robots metadata, and CI verifying astro check, production build, and zero-JS output."}]',
    '["Zero client-side JavaScript by default with native HTML <details> FAQ troubleshooting and OS-following light/soft-dark theming","Zod-validated Markdown content collections for evergreen user guides and shipped release changelogs","Plain-English security comparison covering local-first storage, App Lock, Encrypted Backups, and E2EE Google Drive sync","Self-hosted Latin variable fonts via @fontsource-variable with zero third-party font or cookie requests","Print-optimized stylesheets forcing light tokens and clean page breaks on recovery guides","Edge-enforced security headers (script-src ''none'' CSP, X-Frame-Options, Referrer-Policy) and automated zero-JS CI verification"]',
    '[{"challenge":"Delivering interactive-feeling FAQ navigation, light/dark theming, and crisp typography without shipping any client-side JavaScript or third-party font requests.","solution":"Used native HTML <details>/<summary> disclosures, CSS prefers-color-scheme design tokens, and build-time @fontsource-variable font bundling enforced by a CI zero-JS check."},{"challenge":"Preventing documentation drift and keeping privacy disclosures synchronized across the app and help hub.","solution":"Tagged guides with appVersion frontmatter checked against real releases, linked directly to https://alur.sdyworks.com/privacy as the single privacy source of truth, and verified UI strings against the app codebase."}]',
    '["Selected Astro 7 with custom single-column layouts over a heavier docs framework to keep the manual book-like and completely free of client-side JS.","Self-hosted Plus Jakarta Sans, Source Serif 4, and JetBrains Mono subsets so the site remains cookie-free and third-party-free.","Deployed on Cloudflare Workers Static Assets at help.alur.sdyworks.com with a strict Content Security Policy."]',
    '["A fast, zero-JS static trust hub with plain-English security tables directly supports both user confidence and third-party OAuth/store reviews.","Build-time schema validation on Markdown collections catches broken metadata and version drift before deployment."]',
    '',
    'https://help.alur.sdyworks.com',
    2
);

INSERT INTO project_technologies (project_id, technology_id, display_order) VALUES
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'React 19'), 0),
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'TypeScript'), 1),
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'Vite 8'), 2),
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'Tailwind CSS v4'), 3),
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'TipTap'), 4),
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'Dexie.js (IndexedDB)'), 5),
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'Web Crypto API'), 6),
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'PWA (Workbox)'), 7),
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'Capacitor Android'), 8),
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'Google Drive API (E2EE)'), 9),
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'Google Play Billing'), 10),
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'Vitest'), 11),
((SELECT id FROM projects WHERE slug = 'alur-help'), (SELECT id FROM technologies WHERE name = 'Astro 7'), 0),
((SELECT id FROM projects WHERE slug = 'alur-help'), (SELECT id FROM technologies WHERE name = 'TypeScript'), 1),
((SELECT id FROM projects WHERE slug = 'alur-help'), (SELECT id FROM technologies WHERE name = 'Tailwind CSS v4'), 2),
((SELECT id FROM projects WHERE slug = 'alur-help'), (SELECT id FROM technologies WHERE name = 'Markdown / Zod'), 3),
((SELECT id FROM projects WHERE slug = 'alur-help'), (SELECT id FROM technologies WHERE name = 'Cloudflare Workers Static Assets'), 4),
((SELECT id FROM projects WHERE slug = 'alur-help'), (SELECT id FROM technologies WHERE name = 'GitHub Actions CI'), 5);
