package com.ssafy.glucose.domain.entity;

import java.time.LocalDateTime;

import com.ssafy.glucose.common.entity.BaseEntity;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Schema(description = "하루 식사 중 혈당 차이가 가장 큰 수치를 저장하는 엔티티")
@Entity
@Table(name = "meal_time")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MealTime extends BaseEntity {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "meal_time_id", nullable = false)
	private int mealTimeId;

	@Column(name = "dexcom_id", nullable = false)
	private int dexcomId;

	@Column(name = "meal_type", nullable = false, length = 20)
	private String mealType;

	@Column(name = "start_time", nullable = false)
	private LocalDateTime startTime;

	@Column(name = "spike_value", nullable = false)
	private Integer spikeValue;
}
