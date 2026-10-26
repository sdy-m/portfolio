-- Initial content migrated from the Phase 1 static JSON files
INSERT INTO profile (name, title, tagline, short_introduction, current_role_title, experience_years, bio, career_direction, currently_learning, goals, email, location, github_url, linkedin_url, resume_url) VALUES
('Mohamad Sadiy Bin Mohamed', 'Software Developer', 'Java | Spring Framework | Angular | MySQL | REST APIs', 'Experienced Software Developer with over a decade of hands-on expertise building enterprise, government-scale, and community web applications. Skilled in modern full-stack development with Java, Spring, Angular, and relational databases.', 'Software Developer at Bestinet Sdn Bhd', '10+', 'I am a seasoned Software Developer with over 10 years of professional experience designing, building, and maintaining enterprise web applications and RESTful APIs. At Bestinet Sdn Bhd and previously at Ingeniworks, I have contributed to nationwide and government-critical platforms—including health screening systems for the Ministry of Health Malaysia (eCovid19, TAHSS), foreign workforce placement platforms (MiFPS for the Maldives, FWCMS), and disaster management systems for Telekom Malaysia and MCMC. I specialize in translating complex business requirements into intuitive UI/UX and resilient backend services using Java, Spring, Angular, and MySQL.', 'Deepening enterprise architecture with modern Spring Boot 3, Java 21, and Angular 22, advancing cloud-native and scalable distributed systems.', '["Spring Boot 3 & Java 21 modern LTS capabilities","Angular 22 standalone architecture & reactive signals","Cloud containerization with Docker & CI/CD automation","Database schema versioning with Flyway & performance tuning"]', '["Architect and deliver resilient, high-impact enterprise software systems","Apply clean domain-driven architecture and automated testing practices","Drive seamless collaboration between frontend UI/UX and backend API services"]', 'sadiymohd@gmail.com', 'Cyberjaya / Selangor, Malaysia (Open to Remote & Hybrid)', 'https://github.com', 'https://linkedin.com', 'data/sample-resume.pdf');

INSERT INTO experiences (company, position, period, location, responsibilities, technologies, display_order) VALUES
('Bestinet Sdn Bhd', 'Software Developer', 'Oct 2019 – Present', 'Cyberjaya, Malaysia', '["Engineered and maintained national-scale web applications leveraging Spring Framework (v4.3), Java, Angular, Thymeleaf, and MySQL.","Engineered the Work Permit Module for the Maldives Integrated Foreign Placement System (MiFPS), digitalizing national foreign workforce administration, employer permit workflows, and compliance tracking for the Government of Maldives.","Developed Travellers Advance Health Screening System (TAHSS), enabling international travelers and border health authorities to process pre-departure COVID-19 screening clearances and multi-modal verification across air, land, and sea entry points.","Built the eCovid19 Home Monitoring Assessment module for the Ministry of Health Malaysia (MOH/KKM) to support nationwide pandemic response and patient self-evaluations.","Implemented the FWCMS eComplaint module within the Foreign Worker Centralized Management System, automating grievance forwarding to authorized government agencies and accredited NGOs.","Built ''MyMedium'' collaborative web conferencing and donation management platform integrating AWS infrastructure and Agora Web SDK.","Collaborated closely with backend developers on API contract testing, data validation, and seamless integration between RESTful services and frontend interfaces."]', '["Spring Framework","Java","Angular","MySQL","Thymeleaf","jQuery","AWS","Agora Web SDK","RESTful APIs"]', 1),
('Ingeniworks Sdn Bhd', 'PHP / Full-Stack Programmer', 'Feb 2014 – Oct 2019', 'Cyberjaya, Malaysia', '["Architected, enhanced, and maintained full-stack web applications and RESTful APIs across Linux (Ubuntu) server environments utilizing Laravel and CakePHP.","Developed ''Dashboard Komuniti Pusat Internet'', building frontend, backend, admin portals, and RESTful APIs facilitating digital communication across rural community centers.","Engineered the Disaster Management System module and RESTful APIs for the Security and Integrated Flood Operation Network (S.A.I.F.O.N) Web Admin.","Maintained nationwide Site Survey System and custom reporting modules for Telekom Malaysia (TM) and MCMC integrating JasperReports.","Engineered ''OnBIT'' commercial management suite (Laravel, Vue.js, MariaDB) providing business owners with reseller, inventory, and stock control tools.","Designed relational database schemas and optimized complex SQL queries across MySQL and MariaDB to ensure high availability and data integrity."]', '["PHP","Laravel","CakePHP","AngularJS","Vue.js","MySQL","MariaDB","Linux","JasperReports","RESTful APIs"]', 2),
('Universiti Putra Malaysia (UPM)', 'Freelance Full-Stack Developer', 'Freelance Project', 'Remote / Selangor, Malaysia', '["Engineered ''MyNutriKidney App'', an end-to-end digital health solution comprising a responsive administrative web portal and mobile application for chronic kidney disease (CKD) patients.","Developed cross-platform mobile client with Ionic 5 and Angular 7, providing patients with personalized renal diet tracking calibrated to their specific kidney disease stages.","Implemented robust backend services and RESTful APIs using Laravel and MySQL for clinical data synchronization and dietary calculations."]', '["Angular","Ionic 5","Laravel","PHP","MySQL","Mobile App Development","RESTful APIs"]', 3);

INSERT INTO skill_categories (name, description, display_order) VALUES
('Frontend', 'Building modern, responsive, and cross-platform user interfaces.', 1),
('Backend', 'Enterprise server architecture, robust RESTful APIs, and business workflows.', 2),
('Database', 'Relational schema modeling, query optimization, and data persistence.', 3),
('Tools & Environment', 'Development workflows, version control, build tools, and OS environments.', 4),
('Cloud & Integration', 'Third-party SDK integration, cloud services, and software delivery.', 5);

INSERT INTO skills (category_id, name, highlight, display_order) VALUES
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'Angular', TRUE, 1),
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'TypeScript', TRUE, 2),
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'JavaScript', TRUE, 3),
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'HTML5 & CSS3', FALSE, 4),
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'Bootstrap 5', TRUE, 5),
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'Vue.js', FALSE, 6),
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'Ionic (Mobile)', FALSE, 7),
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'Thymeleaf', FALSE, 8),
((SELECT id FROM skill_categories WHERE name = 'Frontend'), 'jQuery', FALSE, 9),
((SELECT id FROM skill_categories WHERE name = 'Backend'), 'Java (Java 21 / 17)', TRUE, 1),
((SELECT id FROM skill_categories WHERE name = 'Backend'), 'Spring Framework', TRUE, 2),
((SELECT id FROM skill_categories WHERE name = 'Backend'), 'Spring Boot', TRUE, 3),
((SELECT id FROM skill_categories WHERE name = 'Backend'), 'RESTful Web APIs', TRUE, 4),
((SELECT id FROM skill_categories WHERE name = 'Backend'), 'PHP & Laravel', FALSE, 5),
((SELECT id FROM skill_categories WHERE name = 'Backend'), 'CakePHP', FALSE, 6),
((SELECT id FROM skill_categories WHERE name = 'Backend'), 'Spring Data JPA / Hibernate', TRUE, 7),
((SELECT id FROM skill_categories WHERE name = 'Database'), 'MySQL', TRUE, 1),
((SELECT id FROM skill_categories WHERE name = 'Database'), 'MariaDB', FALSE, 2),
((SELECT id FROM skill_categories WHERE name = 'Database'), 'SQL Query Optimization', TRUE, 3),
((SELECT id FROM skill_categories WHERE name = 'Database'), 'Flyway Migrations', FALSE, 4),
((SELECT id FROM skill_categories WHERE name = 'Tools & Environment'), 'Git & GitHub', TRUE, 1),
((SELECT id FROM skill_categories WHERE name = 'Tools & Environment'), 'VS Code', TRUE, 2),
((SELECT id FROM skill_categories WHERE name = 'Tools & Environment'), 'Eclipse IDE', FALSE, 3),
((SELECT id FROM skill_categories WHERE name = 'Tools & Environment'), 'Linux (Ubuntu)', TRUE, 4),
((SELECT id FROM skill_categories WHERE name = 'Tools & Environment'), 'Maven', TRUE, 5),
((SELECT id FROM skill_categories WHERE name = 'Tools & Environment'), 'HeidiSQL', FALSE, 6),
((SELECT id FROM skill_categories WHERE name = 'Tools & Environment'), 'JasperReports', FALSE, 7),
((SELECT id FROM skill_categories WHERE name = 'Cloud & Integration'), 'REST Architecture', TRUE, 1),
((SELECT id FROM skill_categories WHERE name = 'Cloud & Integration'), 'AWS Services', FALSE, 2),
((SELECT id FROM skill_categories WHERE name = 'Cloud & Integration'), 'Agora Web SDK (Video/Audio)', FALSE, 3),
((SELECT id FROM skill_categories WHERE name = 'Cloud & Integration'), 'API Testing & Integration', TRUE, 4),
((SELECT id FROM skill_categories WHERE name = 'Cloud & Integration'), 'CI/CD & Docker', FALSE, 5);

INSERT INTO technologies (name, highlight) VALUES
('Angular 22', FALSE),
('TypeScript', FALSE),
('Bootstrap 5', FALSE),
('RxJS', FALSE),
('HTML5 / CSS3', FALSE),
('Java 21', FALSE),
('Spring Boot 3', FALSE),
('Spring Data JPA', FALSE),
('MySQL 8', FALSE),
('Flyway', FALSE),
('OpenAPI / Swagger', FALSE);

INSERT INTO projects (slug, title, subtitle, short_description, featured, overview, architecture_summary, architecture_layers, main_features, technical_challenges, technical_decisions, lessons_learned, github_url, live_url, display_order) VALUES
('developer-portfolio', 'Developer Portfolio (This Project)', 'Full-Stack Portfolio Application with Clean Architecture', 'A professional developer portfolio demonstrating full-stack engineering practices with Angular 22, Spring Boot 3, MySQL 8, and Flyway database migrations.', TRUE, 'Rather than being just a static resume page, this portfolio is itself an architectural demonstration of a production-ready web application. It features modern Angular standalone architecture on the frontend, decoupled API contracts, and an upcoming Spring Boot backend backed by MySQL with Flyway versioning. It highlights real technical decisions, clean code structure, and responsive design.', 'Decoupled full-stack architecture separating presentation, business logic, and relational persistence.', '[{"layer":"Presentation (Frontend)","tech":"Angular 22 Standalone Components, Bootstrap 5, RxJS","details":"Organized into core (services/models), shared (reusable UI widgets), and features (pages). Consumes REST endpoints via dedicated services."},{"layer":"API & Business Logic (Backend)","tech":"Java 21, Spring Boot 3, Spring Web","details":"Layered design: Controller -> Service -> Repository -> Database. Uses DTOs, global exception handling, and OpenAPI documentation."},{"layer":"Persistence (Database)","tech":"MySQL 8, Spring Data JPA, Hibernate, Flyway","details":"Normalized schema with repeatable, versioned Flyway database migrations."}]', '["Modular Angular architecture following core, shared, and features pattern","Dynamic data binding backed by typed models and RxJS Observable streams","Responsive layout optimized for desktop, tablet, and mobile displays","Dedicated interactive Case Study page explaining technical rationale and architecture","Interactive contact form with real-time reactive validation and UX submission feedback","Categorized skills inventory highlighting technical core competencies","Career timeline with detailed responsibilities and technology tags"]', '[{"challenge":"Decoupling the frontend development from the database setup so the UI can be built and tested independently without rework later.","solution":"Implemented an Angular service layer that returns RxJS Observables populated from static JSON assets matching the exact backend DTO contracts. Swapping to Spring Boot endpoints later requires only updating the API URL base."},{"challenge":"Maintaining clean code organization without boilerplate across expanding features.","solution":"Adopted Angular 22''s standalone components and modern control flow (@if, @for), eliminating legacy NgModules while enforcing a strict core/shared/features folder hierarchy."},{"challenge":"Providing clear, transparent insight to technical interviewers on how the application was built.","solution":"Designed a deep-dive Project Case Study template covering architecture breakdown, technical decisions, and lessons learned."}]', '["Chose Angular 22 + TypeScript for strong type-safety, robust tooling, and clean component isolation.","Selected Bootstrap 5 combined with custom CSS design tokens for rapid, accessible, grid-based responsiveness without heavy runtime overhead.","Architected with RESTful DTO patterns to decouple frontend representations from database entity schemas.","Used Flyway for database schema evolution to ensure predictable, version-controlled migrations across environments."]', '["Investing in well-defined API contracts early saves significant refactoring time when linking frontend to backend.","Adopting a clear feature-module structure from day one prevents monolithic service files and keeps code maintainable as projects scale."]', 'https://github.com/your-username/portfolio', 'https://yourportfolio.dev', 1);

INSERT INTO project_technologies (project_id, technology_id, display_order) VALUES
((SELECT id FROM projects WHERE slug = 'developer-portfolio'), (SELECT id FROM technologies WHERE name = 'Angular 22'), 0),
((SELECT id FROM projects WHERE slug = 'developer-portfolio'), (SELECT id FROM technologies WHERE name = 'TypeScript'), 1),
((SELECT id FROM projects WHERE slug = 'developer-portfolio'), (SELECT id FROM technologies WHERE name = 'Bootstrap 5'), 2),
((SELECT id FROM projects WHERE slug = 'developer-portfolio'), (SELECT id FROM technologies WHERE name = 'RxJS'), 3),
((SELECT id FROM projects WHERE slug = 'developer-portfolio'), (SELECT id FROM technologies WHERE name = 'HTML5 / CSS3'), 4),
((SELECT id FROM projects WHERE slug = 'developer-portfolio'), (SELECT id FROM technologies WHERE name = 'Java 21'), 5),
((SELECT id FROM projects WHERE slug = 'developer-portfolio'), (SELECT id FROM technologies WHERE name = 'Spring Boot 3'), 6),
((SELECT id FROM projects WHERE slug = 'developer-portfolio'), (SELECT id FROM technologies WHERE name = 'Spring Data JPA'), 7),
((SELECT id FROM projects WHERE slug = 'developer-portfolio'), (SELECT id FROM technologies WHERE name = 'MySQL 8'), 8),
((SELECT id FROM projects WHERE slug = 'developer-portfolio'), (SELECT id FROM technologies WHERE name = 'Flyway'), 9),
((SELECT id FROM projects WHERE slug = 'developer-portfolio'), (SELECT id FROM technologies WHERE name = 'OpenAPI / Swagger'), 10);
