SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE TABLE `food` (
	`food_id`	INT	NOT NULL,
	`food_name`	VARCHAR(100)	NOT NULL,
	`carbs`	FLOAT	NULL,
	`protein`	FLOAT	NULL,
	`fat`	FLOAT	NULL,
	`calories`	FLOAT	NULL,
	`amount`	FLOAT	NULL	COMMENT '0.5인분 등'
);