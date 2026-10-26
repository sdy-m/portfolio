CREATE TABLE profile (
    id                  BIGINT       NOT NULL AUTO_INCREMENT,
    name                VARCHAR(150) NOT NULL,
    title               VARCHAR(150) NOT NULL,
    tagline             VARCHAR(255) NOT NULL,
    short_introduction  TEXT         NOT NULL,
    current_role_title  VARCHAR(255) NOT NULL,
    experience_years    VARCHAR(20)  NOT NULL,
    bio                 TEXT         NOT NULL,
    career_direction    TEXT         NOT NULL,
    currently_learning  JSON         NOT NULL,
    goals               JSON         NOT NULL,
    email               VARCHAR(255) NOT NULL,
    location            VARCHAR(255) NOT NULL,
    github_url          VARCHAR(255),
    linkedin_url        VARCHAR(255),
    resume_url          VARCHAR(255),
    created_at          TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE experiences (
    id                BIGINT       NOT NULL AUTO_INCREMENT,
    company           VARCHAR(255) NOT NULL,
    position          VARCHAR(255) NOT NULL,
    period            VARCHAR(100) NOT NULL,
    location          VARCHAR(255) NOT NULL,
    responsibilities  JSON         NOT NULL,
    technologies      JSON         NOT NULL,
    display_order     INT          NOT NULL DEFAULT 0,
    created_at        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE skill_categories (
    id             BIGINT       NOT NULL AUTO_INCREMENT,
    name           VARCHAR(100) NOT NULL,
    description    VARCHAR(500),
    display_order  INT          NOT NULL DEFAULT 0,
    PRIMARY KEY (id),
    CONSTRAINT uk_skill_categories_name UNIQUE (name)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE skills (
    id             BIGINT       NOT NULL AUTO_INCREMENT,
    category_id    BIGINT       NOT NULL,
    name           VARCHAR(150) NOT NULL,
    highlight      BOOLEAN      NOT NULL DEFAULT FALSE,
    display_order  INT          NOT NULL DEFAULT 0,
    PRIMARY KEY (id),
    CONSTRAINT fk_skills_category FOREIGN KEY (category_id) REFERENCES skill_categories (id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE technologies (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    name       VARCHAR(100) NOT NULL,
    category   VARCHAR(100),
    highlight  BOOLEAN      NOT NULL DEFAULT FALSE,
    PRIMARY KEY (id),
    CONSTRAINT uk_technologies_name UNIQUE (name)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE projects (
    id                    BIGINT       NOT NULL AUTO_INCREMENT,
    slug                  VARCHAR(150) NOT NULL,
    title                 VARCHAR(255) NOT NULL,
    subtitle              VARCHAR(255),
    short_description     TEXT         NOT NULL,
    featured              BOOLEAN      NOT NULL DEFAULT FALSE,
    overview              TEXT         NOT NULL,
    architecture_summary  TEXT,
    architecture_layers   JSON         NOT NULL,
    main_features         JSON         NOT NULL,
    technical_challenges  JSON         NOT NULL,
    technical_decisions   JSON         NOT NULL,
    lessons_learned       JSON         NOT NULL,
    github_url            VARCHAR(255),
    live_url              VARCHAR(255),
    display_order         INT          NOT NULL DEFAULT 0,
    created_at            TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT uk_projects_slug UNIQUE (slug)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE project_technologies (
    project_id     BIGINT NOT NULL,
    technology_id  BIGINT NOT NULL,
    display_order  INT    NOT NULL DEFAULT 0,
    PRIMARY KEY (project_id, technology_id),
    CONSTRAINT fk_project_technologies_project FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE CASCADE,
    CONSTRAINT fk_project_technologies_technology FOREIGN KEY (technology_id) REFERENCES technologies (id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE contact_messages (
    id           BIGINT       NOT NULL AUTO_INCREMENT,
    name         VARCHAR(100) NOT NULL,
    email        VARCHAR(255) NOT NULL,
    subject      VARCHAR(200) NOT NULL,
    message      TEXT         NOT NULL,
    read_status  BOOLEAN      NOT NULL DEFAULT FALSE,
    ip_address   VARCHAR(45),
    created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_contact_messages_created_at (created_at)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

-- Reserved for admin authentication (Phase 4)
CREATE TABLE users (
    id             BIGINT       NOT NULL AUTO_INCREMENT,
    username       VARCHAR(100) NOT NULL,
    password_hash  VARCHAR(255) NOT NULL,
    role           VARCHAR(30)  NOT NULL,
    created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT uk_users_username UNIQUE (username)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;
