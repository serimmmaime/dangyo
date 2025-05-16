package com.ssafy.glucose.presentation;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.UUID;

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

	@GetMapping("/code")
	public ResponseEntity<String> handleOAuthCallback(
		@RequestParam Map<String, String> params,
		@RequestHeader("userId") int userId) {
		String result = cgmService.exchangeCodeToToken(params, userId);
		return ResponseEntity.ok(result);
	}

	@PostMapping("/token/refresh")
	public ResponseEntity<String> refreshToken(
		@RequestHeader("userId") int userId) {
		String result = cgmService.refreshAccessToken(userId);
		return ResponseEntity.ok(result);
	}

	@PutMapping("/device")
	public ResponseEntity<String> updateDeviceInfo(
		@RequestHeader("userId") int userId) {
		String result = cgmService.updateDeviceInfo(userId);
		return ResponseEntity.ok(result);
	}

	@GetMapping("/info")
	public ResponseEntity<CGMDto> getInfo(
		@RequestHeader("userId") int userId) {
		return cgmService.getDexcomInfo(userId);
	}

	@PatchMapping("/range")
	public ResponseEntity<String> updateGlucoseRange(
		@RequestHeader("userId") int userId,
		@RequestParam(required = false) Integer min,
		@RequestParam(required = false) Integer max) {
		String result = cgmService.updateMinMaxGlucose(userId, min, max);
		return ResponseEntity.ok(result);
	}

	// ======================= 혈당 측정 관련 =======================

	/**
	 * 마지막 측정 이후 ~ 현재까지의 혈당 데이터를 저장 (중복 제외)
	 */
	@PostMapping("/glucose")
	public ResponseEntity<String> saveEgvs(
		@RequestHeader("userId") int userId) {
		String result = glucoseService.saveEgvs(userId);
		return ResponseEntity.ok(result);
	}

	/**
	 * 지정된 기간의 혈당 데이터를 저장 (중복 제외)
	 */
	@PostMapping("/period")
	public ResponseEntity<String> saveEgvsWithPeriod(
		@RequestHeader("userId") int userId,
		@RequestParam String startDate,
		@RequestParam String endDate) {
		String result = glucoseService.saveEgvsWithPeriod(userId, startDate, endDate);
		return ResponseEntity.ok(result);
	}

	/**
	 * 기간별 내 혈당 데이터 조회
	 */
	@GetMapping("/my/{dexcomId}")
	public ResponseEntity<List<GlucoseDto>> getMyEgvs(
		@PathVariable int dexcomId,
		@RequestParam String startDate,
		@RequestParam String endDate) {
		List<GlucoseDto> result = glucoseService.getMyEgvs(dexcomId, startDate, endDate);
		return ResponseEntity.ok(result);
	}

	/**
	 * 전체 내 혈당 데이터 조회
	 */
	@GetMapping("/all/{dexcomId}")
	public ResponseEntity<List<GlucoseDto>> getMyAllEgvs(
		@PathVariable int dexcomId) {
		List<GlucoseDto> result = glucoseService.getMyAllEgvs(dexcomId);
		return ResponseEntity.ok(result);
	}

	/**
	 * 기간 내 혈당 스파이크 조회
	 */
	@GetMapping("/spike/{dexcomId}")
	public ResponseEntity<List<GlucoseDto>> getSpikeEgvs(
		@PathVariable int dexcomId,
		@RequestParam String startDate,
		@RequestParam String endDate) {
		List<GlucoseDto> result = glucoseService.getSpikeEgvs(dexcomId, startDate, endDate);
		return ResponseEntity.ok(result);
	}

	/**
	 * 혈당 구간별 통계 (LOW / NORMAL / HIGH)
	 */
	@GetMapping("/level/{dexcomId}")
	public ResponseEntity<Map<String, Long>> getGlucoseLevelCounts(
		@PathVariable int dexcomId) {
		Map<String, Long> result = glucoseService.getGlucoseLevelCounts(dexcomId);
		return ResponseEntity.ok(result);
	}
}