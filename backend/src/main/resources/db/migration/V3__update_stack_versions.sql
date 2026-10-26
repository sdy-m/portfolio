-- Portfolio stack is Java 25 + Spring Boot 4 (content was seeded with Java 21 + Spring Boot 3)
UPDATE technologies SET name = 'Java 25' WHERE name = 'Java 21';
UPDATE technologies SET name = 'Spring Boot 4' WHERE name = 'Spring Boot 3';

UPDATE projects
SET short_description     = REPLACE(short_description, 'Spring Boot 3', 'Spring Boot 4'),
    architecture_layers   = CAST(REPLACE(REPLACE(CAST(architecture_layers AS CHAR), 'Java 21', 'Java 25'), 'Spring Boot 3', 'Spring Boot 4') AS JSON)
WHERE slug = 'developer-portfolio';

UPDATE profile
SET career_direction   = REPLACE(REPLACE(career_direction, 'Spring Boot 3', 'Spring Boot 4'), 'Java 21', 'Java 25'),
    currently_learning = CAST(REPLACE(REPLACE(CAST(currently_learning AS CHAR), 'Spring Boot 3', 'Spring Boot 4'), 'Java 21', 'Java 25') AS JSON);
