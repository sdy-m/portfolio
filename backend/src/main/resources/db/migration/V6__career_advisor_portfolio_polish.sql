-- Career advisor polish: add docs_url, de-duplicate profile copy, and rebalance 3 project slots

ALTER TABLE projects
    ADD COLUMN docs_url VARCHAR(255) NULL AFTER live_url;

UPDATE profile
SET short_introduction = 'I build and standardize complex multi-portal enterprise web systems and local-first consumer apps. With 12+ years across TypeScript, Angular, React, and Java Spring Boot, I bridge clean UI architecture with dependable full-stack delivery.',
    bio = 'I''m a Senior Software Developer with 12+ years of experience building enterprise web systems and consumer applications across Malaysia.\n\nAt Bestinet, I focus on frontend architecture, UI standardization, and cross-module troubleshooting across multi-portal government and enterprise platforms (Spring Boot, Thymeleaf, Angular, and Bootstrap 5). My strength sits at the intersection of design and engineering—turning Figma specs into consistent, responsive interfaces while having the full-stack background (Java Spring, PHP/Laravel, MySQL) to debug APIs, data flows, and integration bottlenecks directly.\n\nOutside of enterprise delivery, I design and ship independent local-first products under SDY Works—most recently Alur, an offline-first timeline journal built with React, TypeScript, Vite, Tailwind CSS, and Capacitor. Across both worlds, I integrate AI-assisted engineering workflows (Claude AI, GitHub Copilot, Gemini Pro) to accelerate refactoring, testing, and code quality without sacrificing architectural rigor.',
    career_direction = 'Targeting remote or hybrid Senior Frontend and Full-Stack roles where I can lead UI standardization, build resilient TypeScript (Angular/React) applications, and ship high-impact features alongside product and backend teams.';

INSERT IGNORE INTO technologies (name, highlight) VALUES
('Thymeleaf', FALSE),
('Java', FALSE),
('Spring Framework', FALSE),
('jQuery', FALSE),
('Figma', FALSE),
('RESTful APIs', FALSE),
('MySQL', FALSE),
('Angular', FALSE),
('Spring Boot', FALSE);

UPDATE projects
SET short_description = 'A calm, distraction-free personal timeline journal built with React 19, TypeScript, TipTap, Dexie.js (IndexedDB), and Capacitor Android — featuring 100% offline-first persistence, optional PBKDF2/AES-256-GCM App Lock & encrypted backups, zero-backend E2EE Google Drive delta-sync, and a companion zero-JS Astro 7 help site.',
    overview = 'Alur is a 100% local-first, client-side personal timeline journal with no custom backend server and no mandatory account, engineered to work offline forever. Optimized for calm, distraction-free long-form writing, it ships as a live Web and iOS Home Screen PWA at https://alur.sdyworks.com and as an Android app (com.sdyworks.alur, submitted for Google Play Closed Testing with Google Play Billing Alur Pro and production-verified Google OAuth branding). It is paired with a dedicated zero-JS Astro 7 user manual and security trust hub (https://help.alur.sdyworks.com) — linked via Docs / Help Site — and protected by 103 Vitest + fake-indexeddb unit tests.',
    architecture_summary = '100% client-side local-first architecture separating lightweight timeline metadata from full note bodies, paired with native Android capabilities, optional zero-backend E2EE Google Drive delta-sync, and a zero-JS Astro 7 documentation & trust hub.',
    architecture_layers = '[{"layer":"Client UI & Rich Editor","tech":"React 19, TypeScript, Tailwind CSS v4, TipTap, Vite 8","details":"Code-split vertical timeline (Day and Global All views with CSS content-visibility: auto), distraction-free TipTap rich-text editor, native <dialog> modals, and zero-leak in-memory App Lock gating."},{"layer":"Local Persistence & Crypto","tech":"Dexie.js (IndexedDB), Web Crypto API (PBKDF2-SHA-256 & AES-256-GCM)","details":"Split db.entries metadata and db.entryContents bodies with derived plainText search, privacy-safe scrubbed tombstones, encrypted .json backups with Smart Merge, and non-extractable CryptoKey / AndroidKeyStore vault key persistence."},{"layer":"Platform & Native Layer","tech":"Vite PWA (Workbox), Capacitor 9 Android, Custom AlurNativePlugin (Java)","details":"Offline-capable Web & iOS Home Screen PWA plus native Android features: BiometricPrompt quick-unlock, FLAG_SECURE screen privacy, Storage Access Framework rolling auto-backups, Play Billing 9.1.0, and inexact AlarmManager daily reminders."},{"layer":"Optional E2EE Sync & Help Hub","tech":"Google Drive appDataFolder, Astro 7 (Zero-JS), Cloudflare Workers Static Assets","details":"Zero-backend E2EE delta-sync using dual-wrapped key envelopes, ETag optimistic concurrency on manifest.enc, and conflict-copy / edit-beats-delete resolution — paired with the zero-JS help.alur.sdyworks.com manual and trust hub with strict script-src ''none'' CSP."}]',
    main_features = '["100% offline-first Day and Global (All) vertical timeline with 7-day strip, monthly calendar, and Newest/Oldest sorting","Distraction-free TipTap rich-text editor with Markdown shortcuts, tags, moods, bookmarks, and non-destructive feature visibility toggles","Metadata-only and full-body offline search with debounced paginated results and contextual snippets","Zero-leak PBKDF2-SHA-256 App Lock with one-time recovery code, Android BiometricPrompt quick-unlock, and FLAG_SECURE screen privacy","Plain and AES-256-GCM encrypted .json backups with dry-run Smart Merge, Markdown/PDF book export, and Android SAF rolling auto-backups","Zero-backend E2EE Google Drive delta-sync with silent auto-sync, once-per-device vault key persistence, and cross-platform Pro entitlement","Companion zero-JS Astro 7 user manual, security comparison table, and changelog at help.alur.sdyworks.com with strict CSP headers","Cross-platform Web/iOS PWA and Google Play .aab build backed by 103 Vitest + fake-indexeddb unit tests and GitHub Actions CI"]',
    technical_decisions = '["Chose 100% local-first Dexie.js (IndexedDB) with zero custom backend so user journals stay private, fast, and usable offline forever.","Used Capacitor 9 with a custom Java AlurNativePlugin to share one TypeScript/React codebase across Web PWA, iOS PWA, and Google Play Android while accessing native BiometricPrompt, SAF, Play Billing, and AlarmManager APIs.","Decoupled E2EE Drive Sync keys from per-device screen App Lock using dual-wrapped AES-256-GCM key envelopes and non-extractable CryptoKey / AndroidKeyStore storage.","Built the companion documentation and trust hub in Astro 7 with Zod-validated Markdown, self-hosted variable fonts, and zero client JavaScript so it stays fast, cookie-free, and review-ready.","Protected data integrity and crypto invariants with 103 automated Vitest + fake-indexeddb tests and GitHub Actions CI."]',
    docs_url = 'https://help.alur.sdyworks.com',
    display_order = 1
WHERE slug = 'alur';

INSERT IGNORE INTO project_technologies (project_id, technology_id, display_order) VALUES
((SELECT id FROM projects WHERE slug = 'alur'), (SELECT id FROM technologies WHERE name = 'Astro 7'), 12);

DELETE FROM projects WHERE slug = 'alur-help';

INSERT INTO projects (
    slug, title, subtitle, short_description, featured, overview,
    architecture_summary, architecture_layers, main_features,
    technical_challenges, technical_decisions, lessons_learned,
    github_url, live_url, docs_url, display_order
) VALUES (
    'enterprise-multi-portal-ui',
    'Enterprise Multi-Portal UI Standardization',
    'Cross-Portal Frontend Architecture & UI Standardization (Bestinet Enterprise Systems)',
    'Sanitized architectural case study covering frontend UI standardization, responsive layout unification, Figma-to-production delivery, and cross-module defect resolution across multi-portal government and enterprise web systems.',
    FALSE,
    'Across large-scale government and enterprise platforms at Bestinet Sdn Bhd—spanning government, sponsor, operator, and recruitment agent portals—multiple teams deliver modules concurrently on a mixed stack of Spring Framework/Boot, Thymeleaf, Angular, and Bootstrap 5. This sanitized architectural case study documents the approach used to unify UI patterns, translate Business Analyst Figma specifications into consistent responsive interfaces, resolve cross-browser and iOS layout defects, and debug end-to-end integration issues directly with backend REST APIs without sharing any proprietary data or screenshots.',
    'Multi-portal enterprise web architecture standardizing shared UI patterns, responsive grid conventions, and REST integration contracts across server-rendered Thymeleaf and Angular modules.',
    '[{"layer":"Design & UI Standardization","tech":"Figma, Bootstrap 5, Shared CSS & Layout Patterns","details":"Translating Business Analyst Figma specifications into consistent responsive page shells, form grids, validation states, and table layouts shared across government, sponsor, operator, and recruitment agent portals."},{"layer":"Frontend Modules","tech":"TypeScript, Angular, Thymeleaf, JavaScript (ES6+), jQuery","details":"Implementing and troubleshooting cross-module portal screens across both modern Angular SPAs and server-rendered Spring/Thymeleaf views, maintaining cross-browser and mobile/iOS layout fidelity."},{"layer":"Backend Integration & Data","tech":"Java, Spring Framework / Spring Boot, RESTful APIs, MySQL","details":"Integrating UI workflows with enterprise REST endpoints, diagnosing payload mismatches and end-to-end data flow defects directly alongside backend engineers."}]',
    '["Standardized responsive layout patterns, form controls, navigation shells, and status/feedback conventions across multi-stakeholder enterprise portals","Figma-to-production translation aligning Business Analyst specs with reusable Bootstrap 5, Thymeleaf, and Angular templates","Cross-module frontend troubleshooting resolving layout regressions, cross-browser/iOS rendering bugs, and UI integration defects beyond assigned modules","Ad-hoc frontend guidance and practical pattern reviews helping junior developers implement consistent module-level UI","Direct API and data-flow debugging across frontend state, Spring Framework/Boot REST contracts, and MySQL queries"]',
    '[{"challenge":"UI divergence across multiple stakeholder portals (government, sponsor, operator, and recruitment agent) developed in parallel across mixed Thymeleaf and Angular modules.","solution":"Established shared Bootstrap 5 grid conventions, consistent form/table patterns, and reusable CSS tokens so screens delivered by different module owners looked and behaved cohesively."},{"challenge":"Responsive and cross-browser/iOS layout regressions across dense enterprise forms, tables, and legacy jQuery-enhanced templates.","solution":"Systematically audited viewport breakpoints, flex/grid wrapping, overflow handling, and Safari/mobile input behavior, applying targeted responsive fixes without breaking existing desktop workflows."},{"challenge":"Cross-module integration bugs spanning UI validation, payload formatting, and backend REST responses.","solution":"Leveraged full-stack fluency in Java Spring and MySQL alongside AI-assisted debugging workflows (Claude AI and GitHub Copilot) to trace defects from browser DOM to controller/service payloads and resolve root causes quickly."}]',
    '["Built standardization on top of Bootstrap 5 conventions and lightweight shared CSS rather than introducing a heavy new component library into mature government codebases.","Preserved clear separation between layout/styling templates and REST/data-binding logic so both server-rendered Thymeleaf views and Angular modules remain maintainable.","Prioritized pragmatic, low-risk incremental fixes and direct developer guidance over disruptive rewrites on active multi-team release trains."]',
    '["Consistent UI standards and shared layout patterns save significantly more team time across multi-portal enterprise systems than isolated one-off screen polish.","Full-stack literacy—even in a frontend-focused role—dramatically shortens cross-module triage when debugging API contracts and state mismatches."]',
    '',
    '',
    '',
    2
);

INSERT INTO project_technologies (project_id, technology_id, display_order) VALUES
((SELECT id FROM projects WHERE slug = 'enterprise-multi-portal-ui'), (SELECT id FROM technologies WHERE name = 'TypeScript'), 0),
((SELECT id FROM projects WHERE slug = 'enterprise-multi-portal-ui'), (SELECT id FROM technologies WHERE name = 'Angular'), 1),
((SELECT id FROM projects WHERE slug = 'enterprise-multi-portal-ui'), (SELECT id FROM technologies WHERE name = 'Bootstrap 5'), 2),
((SELECT id FROM projects WHERE slug = 'enterprise-multi-portal-ui'), (SELECT id FROM technologies WHERE name = 'Thymeleaf'), 3),
((SELECT id FROM projects WHERE slug = 'enterprise-multi-portal-ui'), (SELECT id FROM technologies WHERE name = 'Java'), 4),
((SELECT id FROM projects WHERE slug = 'enterprise-multi-portal-ui'), (SELECT id FROM technologies WHERE name = 'Spring Framework'), 5),
((SELECT id FROM projects WHERE slug = 'enterprise-multi-portal-ui'), (SELECT id FROM technologies WHERE name = 'Spring Boot'), 6),
((SELECT id FROM projects WHERE slug = 'enterprise-multi-portal-ui'), (SELECT id FROM technologies WHERE name = 'jQuery'), 7),
((SELECT id FROM projects WHERE slug = 'enterprise-multi-portal-ui'), (SELECT id FROM technologies WHERE name = 'MySQL'), 8),
((SELECT id FROM projects WHERE slug = 'enterprise-multi-portal-ui'), (SELECT id FROM technologies WHERE name = 'Figma'), 9),
((SELECT id FROM projects WHERE slug = 'enterprise-multi-portal-ui'), (SELECT id FROM technologies WHERE name = 'RESTful APIs'), 10);

UPDATE projects
SET live_url = NULL,
    docs_url = NULL,
    display_order = 3
WHERE slug = 'developer-portfolio';
