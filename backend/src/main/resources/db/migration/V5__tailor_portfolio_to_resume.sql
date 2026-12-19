-- Tailor profile, experiences, and skills to match the latest resume

UPDATE profile
SET title = 'Senior Software Developer',
    tagline = 'TypeScript | Angular | React & Vite | Bootstrap 5 | Java Spring | MySQL',
    short_introduction = 'Senior Software Developer with 12+ years of experience building enterprise multi-portal web systems and consumer web applications. Specialized in frontend development, UI standardization, and cross-module troubleshooting—backed by strong full-stack foundations in Java Spring, PHP/Laravel, and MySQL.',
    current_role_title = 'Software Developer (Frontend Focus & UI Standardization) at Bestinet Sdn Bhd',
    experience_years = '12+',
    bio = 'Senior Software Developer with 12+ years of experience building enterprise multi-portal web systems and consumer web applications. Specialized in frontend development, UI standardization, and cross-module troubleshooting using TypeScript, JavaScript, Angular, Bootstrap 5, and Thymeleaf—backed by strong full-stack foundations in Java Spring Framework/Boot, PHP/Laravel, and MySQL. Experienced in leveraging AI-assisted engineering workflows (Claude AI, GitHub Copilot, Gemini Pro) to accelerate delivery and code quality. Creator of Alur (alur.sdyworks.com), an independent timeline journal and note-taking application built with React, Vite, and Tailwind CSS.',
    career_direction = 'Leading frontend architecture, UI standardization, and cross-portal engineering across enterprise and consumer web applications—combining TypeScript, Angular, React, and AI-assisted development workflows with dependable full-stack Java Spring and MySQL foundations.',
    currently_learning = '["React 19, Vite, Tailwind CSS & local-first web/PWA architecture (Alur)","Angular 22 standalone components, reactive signals & modern TypeScript","AI-assisted engineering workflows with Claude AI, GitHub Copilot & Gemini Pro","Cloudflare Pages, Workers/D1, Docker & modern Spring Boot 4 / Java 25"]',
    goals = '["Drive consistent, responsive UI standardization across complex multi-portal enterprise systems","Bridge Figma design specs, frontend craftsmanship, and resilient backend REST APIs","Design, ship, and iterate on independent local-first consumer products under SDY Works"]',
    location = 'Dengkil, Selangor, Malaysia | Open to Remote / Hybrid (Cyberjaya, Putrajaya, Klang Valley)';

DELETE FROM experiences;

INSERT INTO experiences (company, position, period, location, responsibilities, technologies, display_order) VALUES
(
    'Bestinet Sdn Bhd',
    'Software Developer (Frontend Focus & UI Standardization)',
    'Oct 2019 – Present',
    'Cyberjaya, Malaysia',
    '["Drive frontend UI standardization and responsive layout patterns across multi-portal enterprise systems (Spring Framework/Boot, Thymeleaf, Angular, Bootstrap 5), ensuring consistency across government, sponsor, operator, and recruitment agent portals.","Serve as the go-to frontend troubleshooter, resolving cross-module UI bugs, layout issues, and integration defects beyond assigned modules while providing ad-hoc frontend guidance to junior developers on module-level UI implementation.","Translate Figma designs from Business Analysts into responsive, production-ready interfaces and integrate frontend modules with backend REST APIs, leveraging GitHub Copilot and Claude AI to streamline refactoring and debugging.","MiFPS (Maldives Integrated Foreign Placement System — In Development): Contribute to frontend modules and cross-portal UI standardization across Government, Sponsor, Operator, and Recruitment Agent portals.","FWCMS-eComplaint & Universal Recruitment Platform (URP): Built multi-stakeholder interfaces connecting labor-exporting countries, agencies, and NGOs (Spring Framework, Angular, jQuery, MySQL).","Travellers Advance Health Screening System (TAHSS) & eCovid19: Delivered national health screening clearance and Home Monitoring Assessment modules for the Ministry of Health Malaysia under tight timelines (Spring Framework, Thymeleaf, jQuery, MySQL).","MyMedium: Developed frontend interfaces for campaign management, donations, file sharing, and web conferencing using AWS and Agora Web SDK (Spring Framework, Thymeleaf, jQuery, MySQL)."]',
    '["TypeScript","Angular","Bootstrap 5","Thymeleaf","Java","Spring Framework","Spring Boot","jQuery","MySQL","Figma","RESTful APIs","AWS","Agora Web SDK"]',
    1
),
(
    'Ingeniworks Sdn Bhd',
    'Senior PHP Developer',
    'Feb 2014 – Oct 2019',
    'Cyberjaya, Malaysia',
    '["Progressed to Senior PHP Developer, developing, enhancing, and maintaining full-stack web applications and RESTful APIs on Linux using Laravel, CakePHP, MySQL, and MariaDB.","Delivered end-to-end features, admin portals, and database designs for nationwide public-sector and commercial platforms, including S.A.I.F.O.N (Disaster Management System APIs), Dashboard Komuniti Pusat Internet (MCMC/TM community portal), OnBIT (reseller and inventory platform using Laravel + Vue.js), and Bits (school crowdsourcing platform using Laravel + Node.js).","Maintained and expanded reporting modules for MCMC & TM using CakePHP and JasperReports."]',
    '["PHP","Laravel","CakePHP","Vue.js","Node.js","MySQL","MariaDB","Linux","JasperReports","RESTful APIs"]',
    2
),
(
    'SDY Works (Independent Product)',
    'Founder & Developer — Alur',
    '2026',
    'Remote / Selangor, Malaysia',
    '["Designed, built, and deployed Alur (alur.sdyworks.com), a personal timeline journal and long-form note-taking web and Android application using React, Vite, and Tailwind CSS.","Published a dedicated help site (help.alur.sdyworks.com), prepared the Google Play Store listing, and executed a 14-day Android closed beta test.","Leveraged Gemini Pro across prototyping, UX iteration, and documentation workflows."]',
    '["React","TypeScript","Vite","Tailwind CSS","Astro","Capacitor","Cloudflare Pages","Gemini Pro"]',
    3
),
(
    'Universiti Putra Malaysia (UPM)',
    'Full-Stack Web & Mobile Developer (Freelance) — MyNutriKidney App',
    'Freelance Project',
    'Remote / Selangor, Malaysia',
    '["Developed an admin web portal, RESTful API, and cross-platform mobile application (Laravel 6, Ionic 5, Angular 7, MySQL) helping chronic kidney disease patients manage renal diets by disease stage."]',
    '["Angular 7","Ionic 5","Laravel 6","PHP","MySQL","RESTful APIs","Mobile App Development"]',
    4
);

DELETE FROM skills;
DELETE FROM skill_categories;

INSERT INTO skill_categories (name, description, display_order) VALUES
('Frontend (Core)', 'Enterprise multi-portal UI standardization, responsive layouts, and cross-module frontend engineering.', 1),
('Frontend (Recent Product)', 'Modern client-side consumer web, local-first PWA, and cross-platform product development.', 2),
('Backend & APIs', 'Full-stack server foundations, enterprise RESTful APIs, and relational persistence.', 3),
('Databases & Tools', 'Relational & local-first storage, design handoff, IDE tooling, reporting, and edge hosting.', 4),
('AI & Engineering Workflows', 'AI-assisted refactoring, prototyping, debugging, code review, and automated quality checks.', 5);

INSERT INTO skills (category_id, name, highlight, display_order) VALUES
((SELECT id FROM skill_categories WHERE name = 'Frontend (Core)'), 'TypeScript', TRUE, 1),
((SELECT id FROM skill_categories WHERE name = 'Frontend (Core)'), 'JavaScript (ES6+)', TRUE, 2),
((SELECT id FROM skill_categories WHERE name = 'Frontend (Core)'), 'Angular', TRUE, 3),
((SELECT id FROM skill_categories WHERE name = 'Frontend (Core)'), 'HTML5 & CSS3', TRUE, 4),
((SELECT id FROM skill_categories WHERE name = 'Frontend (Core)'), 'Bootstrap 5', TRUE, 5),
((SELECT id FROM skill_categories WHERE name = 'Frontend (Core)'), 'Thymeleaf', FALSE, 6),
((SELECT id FROM skill_categories WHERE name = 'Frontend (Core)'), 'jQuery', FALSE, 7),

((SELECT id FROM skill_categories WHERE name = 'Frontend (Recent Product)'), 'React', TRUE, 1),
((SELECT id FROM skill_categories WHERE name = 'Frontend (Recent Product)'), 'Vite', TRUE, 2),
((SELECT id FROM skill_categories WHERE name = 'Frontend (Recent Product)'), 'Tailwind CSS', TRUE, 3),
((SELECT id FROM skill_categories WHERE name = 'Frontend (Recent Product)'), 'Astro', FALSE, 4),
((SELECT id FROM skill_categories WHERE name = 'Frontend (Recent Product)'), 'PWA / Offline-First', FALSE, 5),
((SELECT id FROM skill_categories WHERE name = 'Frontend (Recent Product)'), 'Capacitor (Android)', FALSE, 6),

((SELECT id FROM skill_categories WHERE name = 'Backend & APIs'), 'Java (Spring Boot)', TRUE, 1),
((SELECT id FROM skill_categories WHERE name = 'Backend & APIs'), 'Spring Framework', TRUE, 2),
((SELECT id FROM skill_categories WHERE name = 'Backend & APIs'), 'PHP (Laravel)', TRUE, 3),
((SELECT id FROM skill_categories WHERE name = 'Backend & APIs'), 'CakePHP', FALSE, 4),
((SELECT id FROM skill_categories WHERE name = 'Backend & APIs'), 'RESTful APIs', TRUE, 5),
((SELECT id FROM skill_categories WHERE name = 'Backend & APIs'), 'Spring Data JPA / Hibernate', FALSE, 6),

((SELECT id FROM skill_categories WHERE name = 'Databases & Tools'), 'MySQL', TRUE, 1),
((SELECT id FROM skill_categories WHERE name = 'Databases & Tools'), 'MariaDB', FALSE, 2),
((SELECT id FROM skill_categories WHERE name = 'Databases & Tools'), 'IndexedDB (Dexie.js)', FALSE, 3),
((SELECT id FROM skill_categories WHERE name = 'Databases & Tools'), 'SQLite / Cloudflare D1', FALSE, 4),
((SELECT id FROM skill_categories WHERE name = 'Databases & Tools'), 'Git & GitHub', TRUE, 5),
((SELECT id FROM skill_categories WHERE name = 'Databases & Tools'), 'Figma', TRUE, 6),
((SELECT id FROM skill_categories WHERE name = 'Databases & Tools'), 'IntelliJ IDEA', FALSE, 7),
((SELECT id FROM skill_categories WHERE name = 'Databases & Tools'), 'Visual Studio Code', TRUE, 8),
((SELECT id FROM skill_categories WHERE name = 'Databases & Tools'), 'JasperReports', FALSE, 9),
((SELECT id FROM skill_categories WHERE name = 'Databases & Tools'), 'Cloudflare Pages & Workers', TRUE, 10),

((SELECT id FROM skill_categories WHERE name = 'AI & Engineering Workflows'), 'GitHub Copilot', TRUE, 1),
((SELECT id FROM skill_categories WHERE name = 'AI & Engineering Workflows'), 'Claude AI', TRUE, 2),
((SELECT id FROM skill_categories WHERE name = 'AI & Engineering Workflows'), 'Gemini Pro', TRUE, 3),
((SELECT id FROM skill_categories WHERE name = 'AI & Engineering Workflows'), 'Refactoring & Debugging', FALSE, 4),
((SELECT id FROM skill_categories WHERE name = 'AI & Engineering Workflows'), 'Prototyping & Code Review', FALSE, 5),
((SELECT id FROM skill_categories WHERE name = 'AI & Engineering Workflows'), 'Automated Testing (Vitest / JUnit)', FALSE, 6);
