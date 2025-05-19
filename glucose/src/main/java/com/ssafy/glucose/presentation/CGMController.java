package com.ssafy.glucose.presentation;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.util.UriComponentsBuilder;

import com.ssafy.glucose.application.dto.CGMDto;
import com.ssafy.glucose.application.dto.GlucoseDto;
import com.ssafy.glucose.application.service.CGMService;
import com.ssafy.glucose.application.service.GlucoseService;
import com.ssafy.glucose.config.DexcomConfig;

import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Tag(name = "혈당 API", description = "혈당 기기 및 혈당 조회 관련 API")
@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/glucose")
@CrossOrigin(origins = "*")
public class CGMController {

	private final CGMService cgmService;
	private final GlucoseService glucoseService;
	private final DexcomConfig dexcomConfig;

	// ======================= Dexcom 토큰 및 연결 설정 =======================

	@Operation(summary = "Dexcom OAuth 인증 요청", description = "Dexcom OAuth 인증을 위한 로그인 URL로 리다이렉트")
	@ApiResponses({
			@ApiResponse(responseCode = "302", description = "Dexcom 로그인 페이지로 리다이렉트 성공")
	})
	@GetMapping("/auth")
	public void authorize(HttpServletResponse response) throws IOException {
		String state = UUID.randomUUID().toString();

		String url = UriComponentsBuilder
			.fromUriString(dexcomConfig.getAUTHORIZATION_ENDPOINT())
			.queryParam("client_id", dexcomConfig.getClientId())
			.queryParam("redirect_uri", dexcomConfig.getRedirectUri())
			.queryParam("response_type", "code")
			.queryParam("scope", "offline_access")
			.queryParam("state", state)
			.build()
			.toUriString();

		log.info("Redirecting to Dexcom OAuth: {}", url);
		response.sendRedirect(url);
	}

	@Operation(summary = "Dexcom OAuth 콜백 처리", description = "Dexcom OAuth 인증 코드로 Access Token을 발급받고 사용자와 연결")
	@ApiResponses({
			@ApiResponse(responseCode = "200", description = "토큰 발급 및 사용자 연결 성공"),
			@ApiResponse(responseCode = "400", description = "잘못된 인증 코드")
	})
	@GetMapping("/code")
	public ResponseEntity<String> handleOAuthCallback(
		@RequestParam Map<String, String> params,
		@RequestHeader("X-User-Id") int userId) {
		String result = cgmService.exchangeCodeToToken(params, userId);
		return ResponseEntity.ok(result);
	}

	@Operation(summary = "Dexcom 토큰 갱신", description = "만료된 Access Token을 Refresh Token으로 갱신")
	@ApiResponses({
			@ApiResponse(responseCode = "200", description = "토큰 갱신 성공"),
			@ApiResponse(responseCode = "401", description = "리프레시 토큰 없음 또는 유효하지 않음")
	})
	@PostMapping("/token/refresh")
	public ResponseEntity<String> refreshToken(
		@RequestHeader("X-User-Id") int userId) {
		String result = cgmService.refreshAccessToken(userId);
		return ResponseEntity.ok(result);
	}

	@Operation(summary = "Dexcom 기기 정보 업데이트", description = "Dexcom 기기 연결 상태 및 설정 정보를 갱신")
	@ApiResponses({
			@ApiResponse(responseCode = "200", description = "기기 정보 갱신 성공"),
			@ApiResponse(responseCode = "401", description = "토큰 만료 또는 유효하지 않음")
	})
	@PutMapping("/device")
	public ResponseEntity<String> updateDeviceInfo(
		@RequestHeader("X-User-Id") int userId) {
		String result = cgmService.updateDeviceInfo(userId);
		return ResponseEntity.ok(result);
	}

	@Operation(summary = "Dexcom 정보 조회", description = "사용자의 Dexcom 연동 상태 및 설정 정보를 조회")
	@ApiResponses({
			@ApiResponse(responseCode = "200", description = "정보 조회 성공"),
			@ApiResponse(responseCode = "404", description = "사용자 정보 없음")
	})
	@GetMapping("/info")
	public ResponseEntity<CGMDto> getInfo(
		@RequestHeader("X-User-Id") int userId) {
		return cgmService.getDexcomInfo(userId);
	}

	@Operation(summary = "혈당 경고 범위 설정", description = "최소/최대 혈당 경고 기준값을 설정")
	@ApiResponses({
			@ApiResponse(responseCode = "200", description = "범위 설정 성공"),
			@ApiResponse(responseCode = "400", description = "입력값 오류 또는 범위 부적절")
	})
	@PatchMapping("/range")
	public ResponseEntity<String> updateGlucoseRange(
		@RequestHeader("X-User-Id") int userId,
		@RequestParam(required = false) Integer min,
		@RequestParam(required = false) Integer max) {
		String result = cgmService.updateMinMaxGlucose(userId, min, max);
		return ResponseEntity.ok(result);
	}

	@Operation(summary = "Dexcom ID 조회", description = "사용자의 Dexcom ID를 조회")
	@ApiResponses({
			@ApiResponse(responseCode = "200", description = "ID 조회 성공"),
			@ApiResponse(responseCode = "404", description = "사용자 정보 없음")
	})
	@GetMapping("/cgmId")
	public int getMyDexcomId(
		@RequestHeader("X-User-Id") int userId) {

		return cgmService.getDexcomId(userId);
	}

	// ======================= 혈당 측정 관련 =======================

	@Operation(summary = "최신 혈당 데이터 저장", description = "Dexcom에서 가장 최근 혈당 데이터를 수집하고 저장")
	@ApiResponses({
			@ApiResponse(responseCode = "200", description = "혈당 데이터 저장 성공"),
			@ApiResponse(responseCode = "500", description = "데이터 조회 또는 파싱 실패")
	})
	@PostMapping("/glucose")
	public ResponseEntity<String> saveEgvs(
		@RequestHeader("X-User-Id") int userId) {
		String result = glucoseService.saveEgvs(userId);
		return ResponseEntity.ok(result);
	}

	@Operation(summary = "기간별 혈당 데이터 저장", description = "지정한 기간 동안의 혈당 데이터를 Dexcom에서 수집해 저장")
	@ApiResponses({
			@ApiResponse(responseCode = "200", description = "혈당 데이터 저장 성공"),
			@ApiResponse(responseCode = "500", description = "데이터 조회 또는 파싱 실패")
	})
	@PostMapping("/period")
	public ResponseEntity<String> saveEgvsWithPeriod(
		@RequestHeader("X-User-Id") int userId,
		@RequestParam String startDate,
		@RequestParam String endDate) {
		String result = glucoseService.saveEgvsWithPeriod(userId, startDate, endDate);
		return ResponseEntity.ok(result);
	}

	/// /////////////////////////
	@Operation(summary = "기간별 혈당 데이터 조회", description = "지정한 기간 동안의 혈당 데이터를 조회")
	@ApiResponses({
			@ApiResponse(responseCode = "200", description = "데이터 조회 성공"),
			@ApiResponse(responseCode = "400", description = "기간 파라미터 누락 또는 형식 오류")
	})
	@GetMapping("/my/{dexcomId}")
	public ResponseEntity<List<GlucoseDto>> getMyEgvs(
		@RequestHeader("X-User-Id") int userId,
		@RequestParam String startDate,
		@RequestParam String endDate) {
		List<GlucoseDto> result = glucoseService.getMyEgvs(userId, startDate, endDate);
		return ResponseEntity.ok(result);
	}

	@Operation(summary = "전체 혈당 데이터 조회", description = "모든 혈당 데이터를 조회")
	@ApiResponses({
			@ApiResponse(responseCode = "200", description = "전체 데이터 조회 성공"),
			@ApiResponse(responseCode = "404", description = "데이터 없음")
	})
	@GetMapping("/all")
	public ResponseEntity<List<GlucoseDto>> getMyAllEgvs(
		@RequestHeader("X-User-Id") int userId) {
		List<GlucoseDto> result = glucoseService.getMyAllEgvs(userId);
		return ResponseEntity.ok(result);
	}

	@Operation(summary = "혈당 스파이크 저장", description = "입력된 식사 시간 기준으로 -30분 +2시간 범위 내에서 혈당의 최대-최소 차이를 계산하여 저장합니다.")
	@ApiResponses({
		@ApiResponse(responseCode = "200", description = "스파이크 저장 완료"),
		@ApiResponse(responseCode = "400", description = "잘못된 요청 (기간 파라미터 누락 등)"),
		@ApiResponse(responseCode = "500", description = "서버 내부 오류")
	})
	@GetMapping("/spike")
	public void getSpikeEgvs(
		@RequestHeader("X-User-Id") int userId,
		@RequestParam String startDate) {

		glucoseService.getSpikeEgvs(userId, startDate);
	}

	@Operation(summary = "하루 중 최대 혈당 스파이크 조회", description = "특정 날짜에 저장된 식사 중 가장 큰 혈당 스파이크 값을 조회합니다.")
	@ApiResponses({
		@ApiResponse(responseCode = "200", description = "최대 스파이크 조회 성공"),
		@ApiResponse(responseCode = "400", description = "잘못된 요청 (기간 파라미터 누락 등)"),
		@ApiResponse(responseCode = "500", description = "서버 내부 오류")
	})
	@GetMapping("/highest/spike")
	public int getHighestSpikeEgvs(
		@RequestHeader("X-User-Id") int userId,
		@RequestParam String startDate) {

		return glucoseService.getHighestSpike(userId, startDate);
	}

	@Operation(summary = "혈당 구간별 통계", description = "혈당 값을 기준으로 LOW/NORMAL/HIGH 구간별 개수를 조회")
	@ApiResponses({
			@ApiResponse(responseCode = "200", description = "통계 조회 성공"),
			@ApiResponse(responseCode = "500", description = "서버 오류")
	})
	@GetMapping("/level")
	public ResponseEntity<Map<String, Long>> getGlucoseLevelCounts(
		@RequestHeader("X-User-Id") int userId) {
		Map<String, Long> result = glucoseService.getGlucoseLevelCounts(userId);
		return ResponseEntity.ok(result);
	}
}