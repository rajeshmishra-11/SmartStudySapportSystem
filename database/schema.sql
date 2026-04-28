CREATE DATABASE IF NOT EXISTS smartstudy;
USE smartstudy;

CREATE TABLE USERS (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'teacher') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE SESSIONS (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    start_time DATETIME,
    end_time DATETIME,
    planned_duration INT COMMENT 'in minutes',
    focus_score DECIMAL(5,2),
    FOREIGN KEY (user_id) REFERENCES USERS(id) ON DELETE CASCADE
);

CREATE TABLE ACTIVITY_LOGS (
    id INT AUTO_INCREMENT PRIMARY KEY,
    session_id INT,
    app_name VARCHAR(255) NOT NULL,
    start_time DATETIME,
    end_time DATETIME,
    duration INT COMMENT 'duration in seconds',
    is_distraction BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (session_id) REFERENCES SESSIONS(id) ON DELETE CASCADE
);

CREATE TABLE BLOCKED_APPS (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    app_name VARCHAR(255) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES USERS(id) ON DELETE CASCADE
);
