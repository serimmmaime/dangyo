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
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Schema(description = "Dexcom 연동 및 설정 정보를 담는 엔티티")
@Entity
@Getter
@Setter
@Builder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Table(name = "cgm")
public class CGM extends BaseEntity {
	@Schema(description = "Dexcom 내부 ID", example = "1")
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "dexcom_id", nullable = false)
	private int dexcomId;

	@Schema(description = "사용자 ID", example = "1")
	@Column(name = "user_id", nullable = false)
	private int userId;

	@Schema(description = "기기 연결 상태", example = "connected")
	@Column(name = "is_connected", length = 20)
	private String isConnected;

	@Schema(description = "최대 혈당값 경고 기준", example = "200")
	@Column(name = "max_glucose", nullable = false)
	private Integer maxGlucose;

	@Schema(description = "최소 혈당값 경고 기준", example = "80")
	@Column(name = "min_glucose")
	private Integer minGlucose;

	@Schema(description = "마지막 혈당 측정 시간", example = "2025-05-16T12:00:00")
	@Column(name = "last_egv_time")
	private LocalDateTime lastEgvTime;

	@Schema(description = "Access Token", example = "eyJhbGciOi...", accessMode = Schema.AccessMode.READ_WRITE)
	@Column(name = "access_token", columnDefinition = "TEXT")
	private String accessToken;

	@Schema(description = "Refresh Token", example = "dXNlci1yZWZyZXNoLXRva2Vu", accessMode = Schema.AccessMode.READ_WRITE)
	@Column(name = "refresh_token", length = 255)
	private String refreshToken;

	@Schema(description = "토큰 발급 시간", example = "2025-05-16T10:00:00")
	@Column(name = "issued_at")
	private LocalDateTime issuedAt;

	@Schema(description = "Access Token 만료 시간", example = "2025-05-16T12:00:00")
	@Column(name = "expires_in")
	private LocalDateTime expiresIn;
}
