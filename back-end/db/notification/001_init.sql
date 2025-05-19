SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE TABLE `notification` (
	`notification_id`	INT	NOT NULL AUTO_INCREMENT PRIMARY KEY,
	`user_id`	INT	NOT NULL,
    `title`	VARCHAR(100)	NULL,
	`message`	VARCHAR(1000)	NULL,
	`sent_at`	VARCHAR(19)	NOT NULL
);

CREATE TABLE `device` (
    `device_id`	INT	NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `user_id`	INT	NOT NULL,
    `device_token`	VARCHAR(255)	NULL
);