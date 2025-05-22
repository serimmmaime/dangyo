SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `cgm` (
    `dexcom_id`			BIGINT			NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `user_id`			BIGINT			NOT NULL,
    `is_connected`		VARCHAR(20)		NULL,
    `max_glucose`		INT			    NOT NULL,
    `min_glucose`	    INT			    NOT NULL,
    `last_egv_time`		TIMESTAMP		NULL,
    `access_token`		TEXT			NULL,
    `refresh_token`		TEXT        	NULL,
    `issued_at`		    TIMESTAMP		NULL,
    `expires_in`		TIMESTAMP		NULL,
    `created_at`        TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    `updated_at`        TIMESTAMP       DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted_at`        TIMESTAMP       NULL
    );

CREATE TABLE IF NOT EXISTS `glucose` (
    `glucose_value_id`	        BIGINT			NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `dexcom_id`			        BIGINT			NOT NULL,
    `value`			    	    INT			    NULL,
    `transmitter_generation`	VARCHAR(20) 	NULL,
    `trend`				        VARCHAR(20)		NULL,
    `recorded_at`		        TIMESTAMP		NOT NULL,
    `created_at`                TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    `updated_at`                TIMESTAMP       DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted_at`                TIMESTAMP       NULL
);

CREATE TABLE IF NOT EXISTS `meal_time` (
    `meal_time_id`              INT         AUTO_INCREMENT PRIMARY KEY,
    `dexcom_id`                 INT         NOT NULL,
    `meal_type`                 VARCHAR(20) NOT NULL,
    `start_time`                DATETIME    NOT NULL,
    `spike_value`               INT         NOT NULL,
    `created_at`                DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`                DATETIME    DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    `deleted_at`                DATETIME    DEFAULT NULL
);


CREATE TABLE  IF NOT EXISTS `glucose_spike` (
	`glucose_spike_id`	INT 	        NOT NULL AUTO_INCREMENT PRIMARY KEY,
	`gender`        	BOOLEAN	        NULL,
	`age`	            ENUM	        NULL	    COMMENT '20, 30, 40, 50, 60, 70, 80, 90+',
	`user_id`       	INT	            NOT NULL,
	`meal_id`	        INT	            NOT NULL,
	`food_id`	        INT	            NOT NULL
);

CREATE TABLE  IF NOT EXISTS `default_glucose_spike` (
	`glucose_spike_id`	INT	            NOT NULL AUTO_INCREMENT PRIMARY KEY,
	`gender`	        BOOLEAN 	    NULL,
	`age`	            ENUM	        NULL	COMMENT '20, 30, 40, 50, 60, 70, 80, 90+',
	`food_id`	        INT	            NOT NULL
);