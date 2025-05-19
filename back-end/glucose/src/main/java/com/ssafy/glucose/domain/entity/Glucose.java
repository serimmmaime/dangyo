package com.ssafy.glucose.domain.entity;

import java.time.LocalDateTime;

import io.swagger.v3.oas.annotations.media.Schema;
import org.hibernate.annotations.BatchSize;

import com.ssafy.glucose.common.entity.BaseEntity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Schema(description = "Dexcom에서 측정된 혈당 정보를 담는 엔티티")
@Entity
@Getter
@BatchSize(size = 100)
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Table(name = "glucose", uniqueConstraints = @UniqueConstraint(columnNames = {"dexcom_id", "recorded_at"}))
public class Glucose extends BaseEntity {

	@Schema(description = "혈당 측정값 식별자", example = "1")
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "glucose_value_id", nullable = false)
	private Long glucoseValueId;

	@Schema(description = "해당 혈당값이 소속된 CGM 정보")
	@ManyToOne
	@JoinColumn(name = "dexcom_id", nullable = false)
	private CGM cgm;

	@Schema(description = "측정된 혈당 값", example = "110")
	@Column(name = "value", nullable = false)
	private Integer value;

	@Schema(description = "송신기 세대 정보", example = "G7")
	@Column(name = "transmitter_generation", length = 20)
	private String transmitterGeneration;

	@Schema(description = "혈당 추세 정보", example = "flat")
	@Column(name = "trend", length = 20)
	private String trend;

	@Schema(description = "측정 시각", example = "2025-05-16T11:30:00")
	@Column(name = "recorded_at", nullable = false)
	private LocalDateTime recordedAt;

	public Glucose(CGM cgm, Integer value, String transmitterGeneration, String trend, LocalDateTime recordedAt) {
		this.cgm = cgm;
		this.value = value;
		this.transmitterGeneration = transmitterGeneration;
		this.trend = trend;
		this.recordedAt = recordedAt;
	}
}