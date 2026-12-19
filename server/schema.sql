-- The server creates these automatically on start. Run manually only if you want to.
CREATE DATABASE IF NOT EXISTS pyd_website CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pyd_website;

CREATE TABLE IF NOT EXISTS contact_messages (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL, company VARCHAR(160) NULL, phone VARCHAR(30) NOT NULL,
    email VARCHAR(160) NOT NULL, subject VARCHAR(200) NOT NULL, message TEXT NOT NULL,
    ip VARCHAR(64) NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_created (created_at)) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, email VARCHAR(160) NOT NULL UNIQUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL, email VARCHAR(160) NOT NULL UNIQUE, phone VARCHAR(15) NULL,
    password_hash VARCHAR(100) NULL, country_code VARCHAR(6) NULL, role VARCHAR(40) NULL, google_id VARCHAR(64) NULL UNIQUE, avatar VARCHAR(400) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS job_applications (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL, job_slug VARCHAR(80) NOT NULL, job_title VARCHAR(160) NOT NULL,
    full_name VARCHAR(120) NOT NULL, email VARCHAR(160) NOT NULL, phone VARCHAR(15) NOT NULL,
    location VARCHAR(120) NOT NULL, experience_years DECIMAL(4,1) NOT NULL,
    current_company VARCHAR(160) NULL, notice_period VARCHAR(40) NULL, expected_salary VARCHAR(60) NULL,
    linkedin_url VARCHAR(300) NULL, cover_note TEXT NULL,
    resume_file VARCHAR(120) NOT NULL, resume_original VARCHAR(200) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'Received',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_user_job (user_id, job_slug),
    CONSTRAINT fk_app_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE) ENGINE=InnoDB;
