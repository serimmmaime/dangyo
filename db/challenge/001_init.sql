SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE TABLE `challenge` (
	`challenge_id`	INT	NOT NULL,
	`name`	VARCHAR(100)	NULL,
	`start_date`	VARCHAR(10)	NULL,
	`end_date`	VARCHAR(10)	NULL,
	`created_at`	VARCHAR(19)	NULL,
	`updated_at`	VARCHAR(19)	NULL,
	`food`	VARCHAR(50)	NULL,
	`target`	INT	NULL,
	`carb`	FLOAT	NULL,
	`protein`	FLOAT	NULL,
	`fat`	FLOAT	NULL,
	`kalories`	FLOAT	NULL,
	`condition`	ENUM	NULL	COMMENT 'OVER, UNDER',
	`type`	INT	NULL,
	`participants`	INT	NULL,
	`password`	VARCHAR(20)	NULL	COMMENT 'NULLABLE',
	`user_id`	INT	NOT NULL
);

CREATE TABLE `challenge_participate` (
	`challenge_participate_id`	INT	NOT NULL,
	`achievement`	FLOAT	NULL,
	`target`	INT	NULL	COMMENT 'default=0',
	`carb`	FLOAT	NULL	COMMENT 'default=0',
	`protein`	FLOAT	NULL	COMMENT 'default=0',
	`fat`	FLOAT	NULL	COMMENT 'default=0',
	`kalories`	FLOAT	NULL	COMMENT 'default=0',
	`challenge_id`	INT	NOT NULL,
	`user_id`	INT	NOT NULL
);

CREATE TABLE `challenge_board` (
	`board_id`	INT	NOT NULL,
	`type`	ENUM	NULL	COMMENT 'announce, general',
	`title`	VARCHAR(100)	NULL,
	`content`	TEXT	NULL,
	`like`	INTEGER	NULL	COMMENT 'default=0',
	`created_at`	VARCHAR(19)	NULL,
	`updated_at`	VARCHAR(19)	NULL,
	`challenge_id`	BIGINT	NOT NULL,
	`user_id`	BIGINT	NOT NULL
);

CREATE TABLE `comment` (
	`comment_id`	INT	NOT NULL,
	`content`	VARCHAR(1000)	NULL,
	`created_at`	VARCHAR(19)	NULL,
	`updated_at`	VARCHAR(19)	NULL,
	`board_id`	INT	NOT NULL,
	`user_id`	INT	NOT NULL
);

CREATE TABLE `like` (
	`like_id`	INT	NOT NULL,
	`like`	BOOLEAN	NULL	COMMENT 'default: false',
	`board_id`	INT	NOT NULL,
	`user_id`	INT	NOT NULL
);

CREATE TABLE `badge` (
	`badge_id`	INT	NOT NULL,
	`personal_grade`	ENUM	NULL,
	`group_grade`	ENUM	NULL,
	`badge_image_url`	VARCHAR(255)	NULL,
	`deco_image_url`	VARCHAR(255)	NULL,
	`created_at`	TIMESTAMP	NULL,
	`challenege_name`	VARCHAR(100)	NULL,
	`challenge_id`	INT	NOT NULL
);

CREATE TABLE `collected_badge` (
	`collected_badge_id`	INT	NOT NULL,
	`created_at`	TIMESTAMP	NULL,
	`badge_id`	BIGINT	NOT NULL,
	`user_id`	INT	NOT NULL
);