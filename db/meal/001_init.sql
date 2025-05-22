SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE TABLE `meal` (
	`meal_id`	INT	NOT NULL,
	`user_id`	INT	NOT NULL,
	`meal_time`	VARCHAR(19)	NOT NULL,
	`meal_index`	INT	NOT NULL	COMMENT '1=아침, 2=점심, 3=저녁, 4~=간식',
	`created_at`	VARCHAR(19)	NULL,
	`memo`	VARCHAR(100)	NULL,
	`meal_items`	VARCHAR(3000)	NULL	COMMENT 'food_id 포함 json 형식의 영양성분정보를 String으로 기록'
);