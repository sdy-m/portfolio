-- Add Lokal case study and update SDY Works experience & profile copy to include Lokal

INSERT IGNORE INTO technologies (name, highlight) VALUES
('Canvas / ImageBitmap API', FALSE),
('Web Workers', FALSE),
('pdf-lib', FALSE),
('exifr', FALSE),
('Cloudflare Workers Static Assets', FALSE),
('GitHub Actions CI', FALSE);

UPDATE projects
SET display_order = 3
WHERE slug = 'enterprise-multi-portal-ui';

UPDATE projects
SET display_order = 4
WHERE slug = 'developer-portfolio';

INSERT INTO projects (
    slug, title, subtitle, short_description, featured, overview,
    architecture_summary, architecture_layers, main_features,
    technical_challenges, technical_decisions, lessons_learned,
    github_url, live_url, docs_url, display_order
) VALUES (
    'lokal',
    'Lokal — Zero-Upload Private File Toolkit',
    'Offline-Ready Browser File Toolkit (Web & Mobile PWA)',
    'A zero-upload, offline-ready browser toolkit built with React 19, TypeScript, Vite 8, Tailwind CSS v4, and Workbox PWA — featuring batch image compression with exact-KB binary-search targeting, PDF merging with page-range extraction, and EXIF/GPS metadata scrubbing with zero third-party network requests.',
    FALSE,
    'Lokal is a 100% client-side, zero-upload browser file toolkit engineered for sensitive everyday workflows—batch image compression and resizing, PDF merging with custom page ranges, and EXIF/GPS metadata scrubbing—without uploading files to remote servers. Deployed live on Cloudflare Workers Static Assets at https://lokal.sdyworks.com with strict CSP headers and open-sourced under MIT at https://github.com/sdy-m/lokal, it pairs self-hosted fonts and a locally bundled Web Worker with one-click synthetic demo files (including hand-built binary TIFF/EXIF GPS samples) and 19 Vitest unit tests in GitHub Actions CI.',
    '100% client-side, code-split browser architecture combining off-thread image compression, Canvas/ImageBitmap pixel pipelines, in-browser PDF assembly, and zero-external-request PWA caching.',
    '[{"layer":"Client UI & Code-Split Workspaces","tech":"React 19, TypeScript, Tailwind CSS v4, Vite 8","details":"Lazy-loaded Image Studio, PDF Merge, EXIF Scrub, and Privacy verification workspaces with keyboard-accessible before/after image comparison, accessible Move Up/Down PDF reordering, and strict ObjectURL lifecycle tracking."},{"layer":"Media & Binary Processing Engines","tech":"Canvas / ImageBitmap API, Web Workers, pdf-lib, exifr, JSZip","details":"Adaptive 6-step binary-search compression for exact KB/MB budgets, sequential batch processing with explicit ImageBitmap disposal, two-pass EXIF verification, and an in-memory binary TIFF/EXIF APP1 JPEG generator for one-click demos."},{"layer":"Privacy & Offline PWA Layer","tech":"Vite PWA (Workbox), @fontsource Self-Hosted Fonts, Local Worker Bundle","details":"Self-hosted Plus Jakarta Sans, Public Sans, and IBM Plex Mono fonts plus a locally bundled browser-image-compression worker script (eliminating hidden CDN fetches) precached by Workbox for full airplane-mode execution."},{"layer":"Edge Delivery & Verification","tech":"Cloudflare Workers Static Assets, _headers CSP, Vitest, GitHub Actions CI","details":"Deployed at lokal.sdyworks.com with wrangler.jsonc SPA routing and strict CSP headers (connect-src ''self'' blob: data:, frame-ancestors ''none''), backed by 19 Vitest unit tests including a real binary EXIF APP1 round-trip test."}]',
    '["Batch image compression, resizing (exact pixels, scale %, contain/cover/stretch), and JPEG/PNG/WebP conversion with interactive before/after split comparison and ZIP export","Target File Size Mode using adaptive binary search over lossy quality (and proportional downscaling only when needed) to hit strict KB/MB upload limits","Client-side PDF merging with drag-and-drop plus accessible Move Up/Down reordering, custom page-range parsing (e.g. 1-3, 5), and author/creator metadata stripping","Forensic EXIF & GPS metadata auditor flagging exposed coordinates, followed by Canvas pixel scrubbing and a real second-pass exifr verification confirming 0 remaining tags","One-click built-in demo loaders that synthesize sample PDFs and hand-crafted binary TIFF/EXIF APP1 JPEGs with real GPS coordinates directly in memory","True zero-external-request offline PWA with self-hosted fonts, locally bundled Web Worker script, and strict edge-enforced CSP headers"]',
    '[{"challenge":"Hitting strict user-defined upload size caps (e.g. 100 KB or 200 KB) without blindly crushing image quality or shrinking dimensions unnecessarily.","solution":"Implemented a 6-step binary search between quality 0.12 and 0.92 at full resolution to find the highest visual quality under the byte budget, falling back to proportional sqrt(target/actual) downscaling only when minimum lossy quality still exceeds the cap."},{"challenge":"Guaranteeing genuinely zero third-party network requests in DevTools and full offline Web Worker execution—even when libraries hide default CDN URLs.","solution":"Audited runtime requests and discovered browser-image-compression defaulted its worker libURL to cdn.jsdelivr.net; bundled the worker script locally via Vite ?url, self-hosted all typography via @fontsource, and enforced strict CSP headers in public/_headers."},{"challenge":"Preventing heavy binary libraries (pdf-lib, exifr, jszip) from bloating initial load or causing browser memory leaks during batch file processing.","solution":"Code-split non-default workspaces with React.lazy and dynamic imports—cutting the initial JS chunk from 951 kB to 327 kB (70% smaller gzipped)—while processing batches sequentially, disposing ImageBitmap instances in finally blocks, and revoking every Blob ObjectURL on removal or unmount."}]',
    '["Chose Canvas pixel redraw + second-pass exifr verification for v1 EXIF scrubbing to guarantee 100% removal of EXIF, GPS, IPTC, XMP, and thumbnails with zero parser leak risk, documenting lossless JPEG APP1/APP13 segment stripping as the v2 upgrade.","Bundled all fonts and the compression Web Worker script as first-party static assets so the app remains verifiable under strict CSP and fully functional in airplane mode.","Synthesized binary TIFF/EXIF demo JPEGs and PDFs in memory so recruiters and users can test every workflow in one click without uploading personal files.","Protected pure parsing, dimension calculation, formatting, and binary EXIF round-trip invariants with 19 Vitest unit tests and GitHub Actions CI."]',
    '["Auditing third-party library internals is essential for strict privacy claims—default CDN worker fallbacks and external font stylesheets silently break offline mode and zero-network guarantees unless explicitly bundled.","Passing ArrayBuffer rather than Blob to exifr.parse() keeps EXIF inspection compatible across both browser runtimes and Node-based Vitest suites without needing DOM polyfills."]',
    'https://github.com/sdy-m/lokal',
    'https://lokal.sdyworks.com',
    '',
    2
);

INSERT IGNORE INTO project_technologies (project_id, technology_id, display_order) VALUES
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'React 19'), 0),
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'TypeScript'), 1),
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'Vite 8'), 2),
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'Tailwind CSS v4'), 3),
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'Canvas / ImageBitmap API'), 4),
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'Web Workers'), 5),
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'pdf-lib'), 6),
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'exifr'), 7),
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'PWA (Workbox)'), 8),
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'Cloudflare Workers Static Assets'), 9),
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'Vitest'), 10),
((SELECT id FROM projects WHERE slug = 'lokal'), (SELECT id FROM technologies WHERE name = 'GitHub Actions CI'), 11);

UPDATE experiences
SET position = 'Founder & Developer — Alur & Lokal',
    responsibilities = '["Architected, built, and shipped a local-first, cross-platform timeline journal and note-taking app (Web PWA & Android) using React, TypeScript, Vite, Tailwind CSS, TipTap, IndexedDB (Dexie.js), and Capacitor.","Engineered offline-first persistence, optional PBKDF2/AES-256-GCM App Lock and encrypted backups (Web Crypto API), and zero-backend end-to-end encrypted Google Drive delta-sync, backed by Vitest automated tests.","Built and deployed a zero-JavaScript Astro documentation and trust hub (help.alur.sdyworks.com) on Cloudflare with strict CSP headers, prepared Google Play Store listings, and executed a 14-day Android closed beta using Gemini Pro for rapid UX iteration and documentation.","Built and shipped Lokal (lokal.sdyworks.com), an open-source, zero-upload browser file toolkit (React 19, TypeScript, Vite 8, Workbox PWA) for batch image compression with binary-search KB targeting, PDF merging, and EXIF/GPS scrubbing—deployed on Cloudflare Workers with strict CSP and Vitest CI."]',
    technologies = '["React","TypeScript","Vite","Tailwind CSS","TipTap","IndexedDB (Dexie.js)","Web Crypto API","Capacitor","Astro","Vitest","Cloudflare Workers & Pages","Gemini Pro"]'
WHERE company = 'SDY Works (Independent Product)';

UPDATE profile
SET bio = 'I''m a Senior Software Developer with 12+ years of experience building enterprise web systems and consumer applications across Malaysia.\n\nAt Bestinet, I focus on frontend architecture, UI standardization, and cross-module troubleshooting across multi-portal government and enterprise platforms (Spring Boot, Thymeleaf, Angular, and Bootstrap 5). My strength sits at the intersection of design and engineering—turning Figma specs into consistent, responsive interfaces while having the full-stack background (Java Spring, PHP/Laravel, MySQL) to debug APIs, data flows, and integration bottlenecks directly.\n\nOutside of enterprise delivery, I design and ship independent local-first products under SDY Works—most recently Alur, an offline-first timeline journal, and Lokal, a zero-upload browser file toolkit—built with React, TypeScript, Vite, Tailwind CSS, and Capacitor. Across both worlds, I integrate AI-assisted engineering workflows (Claude AI, GitHub Copilot, Gemini Pro) to accelerate refactoring, testing, and code quality without sacrificing architectural rigor.',
    currently_learning = '["React 19, Vite, Tailwind CSS & local-first web/PWA architecture (Alur & Lokal)","Angular 22 standalone components, reactive signals & modern TypeScript","AI-assisted engineering workflows with Claude AI, GitHub Copilot & Gemini Pro","Cloudflare Pages, Workers/D1, Docker & modern Spring Boot 4 / Java 25"]';
