SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE TABLE `user` (
	`user_id`	INT	NOT NULL AUTO_INCREMENT PRIMARY KEY,
	`email`	VARCHAR(50)	NULL,
	`name`	VARCHAR(30)	NULL,
	`nickname`	VARCHAR(30)	NULL,
	`profile`	VARCHAR(255)	NULL,
	`gender`	BOOLEAN	NULL,
	`birthdate`	VARCHAR(10)	NULL,
	`height`	FLOAT	NULL,
	`weight`	FLOAT	NULL,
	`created_at`	VARCHAR(19)	NULL,
	`social_info`	VARCHAR(100)	NULL	COMMENT 'SNS 계정 정보(토큰 등)',
	`diabetes` VARCHAR(30) NULL
);

CREATE TABLE `auth_social` (
	`auth_social_id`	INT	NOT NULL AUTO_INCREMENT PRIMARY KEY,
	`user_id`	INT	NOT NULL,
	`social_account`	VARCHAR(30)	NULL,
	`social_type`	VARCHAR(30)	NULL	COMMENT 'KAKAO'
);