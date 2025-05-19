SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE TABLE `report` (
	`report_id`	INT	NOT NULL,
	`user_id`	INT	NOT NULL,
	`meal_id`	INT	NOT NULL,
	`average_glucose`	FLOAT	NULL	COMMENT '식사 후 일정 시간 동안의 평균 혈당',
	`max_glucose`	FLOAT	NULL	COMMENT '식사 후 일정 시간 동안의 최대 혈당',
	`min_glucose`	FLOAT	NULL	COMMENT '식사 후 최소 혈당',
	`feedback`	VARCHAR(1000)	NULL	COMMENT 'AI 분석 결과 또는 의학적 피드백',
	`created_at`	VARCHAR(19)	NOT NULL	COMMENT 'YYYY-MM-DD HH:mm:ss 기준',
	`spike_count`	INT	NULL	COMMENT '혈당스파이크 발생 횟수',
	`spike_standard`	INT	NULL	COMMENT '혈당스파이크 판단 기준',
	`hypo_count`	INT	NULL	COMMENT '저혈당 발생 횟수(hypoglycemia)',
	`hypo_standard`	INT	NULL	COMMENT '저혈당 판단 기준'
);