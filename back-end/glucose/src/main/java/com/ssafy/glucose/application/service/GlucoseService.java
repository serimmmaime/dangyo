package com.ssafy.glucose.application.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.ssafy.glucose.application.convert.GlucoseConverter;
import com.ssafy.glucose.application.dto.GlucoseDto;
import com.ssafy.glucose.common.error.GlobalErrorCodes;
import com.ssafy.glucose.common.exception.BusinessException;
import com.ssafy.glucose.common.util.TimeUtil;
import com.ssafy.glucose.config.DexcomConfig;
import com.ssafy.glucose.domain.entity.CGM;
import com.ssafy.glucose.domain.entity.Glucose;
import com.ssafy.glucose.domain.entity.GlucoseLevel;
import com.ssafy.glucose.domain.entity.MealTime;
import com.ssafy.glucose.domain.repository.CGMRepository;
import com.ssafy.glucose.domain.repository.GlucoseRepository;
import com.ssafy.glucose.domain.repository.MealTimeRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class GlucoseService {

	private final DexcomConfig dexcomConfig;
	private final GlucoseRepository glucoseRepository;
	private final MealTimeRepository mealTimeRepository;
	private final CGMService cgmService;
	private final CGMRepository cgmRepository;

	private final RestTemplate restTemplate = new RestTemplate();
	private final DateTimeFormatter isoFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss");

	@Transactional
	public String saveEgvs(int userId) {
		CGM cgm = cgmRepository.findByUserId(userId)
			.orElseThrow(() -> {
				log.error("saveEgvs: DexcomAuth 정보 없음 (userId={})", userId);
				return new BusinessException(GlobalErrorCodes.DEXCOM201_NO_AUTH);
			});

		int dexcomId = cgm.getDexcomId();

		if (cgm.getExpiresIn() == null || cgm.getExpiresIn().isBefore(LocalDateTime.now())) {
			log.info("accessToken 만료됨. 갱신 시도 (dexcomId={})", dexcomId);
			cgmService.refreshAccessToken(cgm.getDexcomId());
			cgm = cgmRepository.findByDexcomId(dexcomId)
				.orElseThrow(() -> {
					log.error("refreshAccessToken: DexcomAuth 정보 없음 (dexcomId={})", dexcomId);
					return new BusinessException(GlobalErrorCodes.DEXCOM_AUTH_NOT_FOUND);
				});
		} else {
			log.info("accessToken 유효함 (만료 시각: {})", cgm.getExpiresIn());
		}

		String token = cgm.getAccessToken();
		if (token == null) {
			log.warn("saveEgvs: access_token 없음 (dexcomId={})", dexcomId);
			throw new BusinessException(GlobalErrorCodes.DEXCOM202_INVALID_TOKEN);
		}

		LocalDateTime end = LocalDateTime.now();
		LocalDateTime start = (cgm.getLastEgvTime() != null)
			? cgm.getLastEgvTime()
			: end.minusHours(1);

		log.info("saveEgvs: 요청 기간 {} ~ {}", isoFormatter.format(start), isoFormatter.format(end));

		List<LocalDateTime> existingTimes = glucoseRepository.findTimesByDexcomIdAndTimeRange(dexcomId, start, end);
		DateTimeFormatter minuteFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm");
		Set<String> existingTimeSet = existingTimes.stream()
			.map(minuteFormatter::format)
			.collect(Collectors.toSet());
		log.info("기존 저장된 recordedAt (분 단위): {}", existingTimeSet);

		String url = dexcomConfig.getEGV_ENDPOINT()
			+ "?startDate=" + isoFormatter.format(start)
			+ "&endDate=" + isoFormatter.format(end);

		HttpHeaders headers = new HttpHeaders();
		headers.setBearerAuth(token);
		headers.setContentType(MediaType.APPLICATION_JSON);
		HttpEntity<Void> request = new HttpEntity<>(headers);

		String raw;
		try {
			ResponseEntity<String> resp = restTemplate.exchange(url, HttpMethod.GET, request, String.class);
			raw = resp.getBody();
			log.info("saveEgvs: Dexcom raw body: {}", raw);
		} catch (Exception e) {
			log.error("saveEgvs: 혈당 데이터 조회 실패 (dexcomId={})", dexcomId, e);
			throw new BusinessException(GlobalErrorCodes.DEXCOM203_EGV_FETCH_FAILED);
		}

		try {
			List<Glucose> parsed = GlucoseConverter.fromDexcomJson(cgm, raw);

			List<Glucose> filtered = parsed.stream()
				.filter(g -> !existingTimeSet.contains(minuteFormatter.format(g.getRecordedAt())))
				.toList();

			List<String> filteredTimes = filtered.stream()
				.map(g -> minuteFormatter.format(g.getRecordedAt()))
				.toList();
			log.info("신규 저장 대상 recordedAt 목록 (분 단위): {}", filteredTimes);

			if (!filtered.isEmpty()) {
				glucoseRepository.saveAll(filtered);
				filtered.stream()
					.map(Glucose::getRecordedAt)
					.max(LocalDateTime::compareTo)
					.ifPresent(cgm::setLastEgvTime);
			} else {
				log.info("saveEgvs: 저장할 데이터가 없습니다. ({} ~ {})", start, end);
			}

			return String.format("총 %d건의 혈당 데이터를 저장했습니다. (%s ~ %s)", filtered.size(), isoFormatter.format(start), isoFormatter.format(end));
		} catch (Exception e) {
			log.error("saveEgvs: 혈당 데이터 파싱 실패 (dexcomId={})", dexcomId, e);
			throw new BusinessException(GlobalErrorCodes.DEXCOM204_JSON_PARSE_FAILED);
		}
	}

	@Transactional
	public String saveEgvsWithPeriod(int userId, String startDate, String endDate) {
		CGM cgm = cgmRepository.findByUserId(userId)
			.orElseThrow(() -> {
				log.error("saveEgvsWithPeriod: DexcomAuth 정보 없음 (userIdId={})", userId);
				return new BusinessException(GlobalErrorCodes.DEXCOM201_NO_AUTH);
			});

		int dexcomId = cgm.getDexcomId();

		if (cgm.getExpiresIn() == null || cgm.getExpiresIn().isBefore(LocalDateTime.now())) {
			log.info("accessToken 만료됨. 갱신 시도 (dexcomId={})", dexcomId);
			cgmService.refreshAccessToken(cgm.getDexcomId());
			cgm = cgmRepository.findByDexcomId(dexcomId)
				.orElseThrow(() -> {
					log.error("refreshAccessToken: DexcomAuth 정보 없음 (dexcomId={})", dexcomId);
					return new BusinessException(GlobalErrorCodes.DEXCOM_AUTH_NOT_FOUND);
				});
		} else {
			log.info("accessToken 유효함 (만료 시각: {})", cgm.getExpiresIn());
		}

		String token = cgm.getAccessToken();
		if (token == null) {
			log.warn("saveEgvsWithPeriod: access_token 없음 (dexcomId={})", dexcomId);
			throw new BusinessException(GlobalErrorCodes.DEXCOM202_INVALID_TOKEN);
		}

		LocalDateTime startKCT = LocalDateTime.parse(startDate, isoFormatter);
		LocalDateTime endKCT = LocalDateTime.parse(endDate, isoFormatter);
		LocalDateTime start = TimeUtil.toUTCLocalDateTime(startDate);
		LocalDateTime end = TimeUtil.toUTCLocalDateTime(endDate);
		log.info("startDate :{}  ~ endDate :{}", startDate, endDate);
		log.info("start :{}  ~ end :{}", start, end);

		DateTimeFormatter minuteFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm");

		List<LocalDateTime> existingTimes = glucoseRepository.findTimesByDexcomIdAndTimeRange(dexcomId, startKCT, endKCT);
		Set<String> existingTimeSet = existingTimes.stream()
			.map(minuteFormatter::format)
			.collect(Collectors.toSet());

		log.info("기존 저장된 recordedAt (분 단위): {}", existingTimeSet);

		HttpHeaders headers = new HttpHeaders();
		headers.setBearerAuth(token);
		headers.setContentType(MediaType.APPLICATION_JSON);
		HttpEntity<Void> request = new HttpEntity<>(headers);

		List<Glucose> allToSave = new ArrayList<>();
		LocalDateTime cursor = start;

		while (cursor.isBefore(end)) {
			LocalDateTime next = cursor.plusHours(12).isAfter(end) ? end : cursor.plusHours(12);
			log.info("saveEgvsWithPeriod: 요청 기간 {} ~ {}", cursor, next);

			String url = dexcomConfig.getEGV_ENDPOINT()
				+ "?startDate=" + isoFormatter.format(cursor)
				+ "&endDate=" + isoFormatter.format(next);

			String raw;
			try {
				raw = restTemplate.exchange(url, HttpMethod.GET, request, String.class).getBody();
			} catch (Exception e) {
				log.error("saveEgvsWithPeriod: 혈당 데이터 조회 실패 ({}~{})", cursor, next, e);
				throw new BusinessException(GlobalErrorCodes.DEXCOM203_EGV_FETCH_FAILED);
			}

			List<Glucose> parsed;
			try {
				parsed = GlucoseConverter.fromDexcomJson(cgm, raw);
			} catch (Exception e) {
				log.error("saveEgvsWithPeriod: 혈당 데이터 파싱 실패 ({}~{})", cursor, next, e);
				throw new BusinessException(GlobalErrorCodes.DEXCOM204_JSON_PARSE_FAILED);
			}

			List<Glucose> filtered = parsed.stream()
				.filter(g -> !existingTimeSet.contains(minuteFormatter.format(g.getRecordedAt())))
				.toList();

			List<String> filteredTimes = filtered.stream()
				.map(g -> minuteFormatter.format(g.getRecordedAt()))
				.toList();
			log.info("신규 저장 대상 recordedAt 목록 (분 단위): {}", filteredTimes);

			allToSave.addAll(filtered);

			filtered.stream()
				.map(Glucose::getRecordedAt)
				.map(minuteFormatter::format)
				.forEach(existingTimeSet::add);

			cursor = next;
		}

		if (!allToSave.isEmpty()) {
			glucoseRepository.saveAll(allToSave);
			allToSave.stream()
				.map(Glucose::getRecordedAt)
				.max(LocalDateTime::compareTo)
				.ifPresent(cgm::setLastEgvTime);
		} else {
			log.info("saveEgvsWithPeriod: 저장할 데이터가 없습니다. ({} ~ {})", start, end);
		}

		return String.format("총 %d건의 혈당 데이터를 저장했습니다. (%s ~ %s)", allToSave.size(), startDate, endDate);
	}

	public List<GlucoseDto> getMyEgvs(int userId, String startDate, String endDate) {
		int dexcomId = cgmService.getDexcomId(userId);
		if (startDate == null || endDate == null) {
			log.error("getMyEgvs: 기간 파라미터 누락");
			throw new BusinessException(GlobalErrorCodes.DEXCOM205_INVALID_PERIOD);
		}

		log.info("getMyEgvs: dexcomId={}, startDate={}, endDate={}", dexcomId, startDate, endDate);

		DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;
		LocalDateTime start = LocalDateTime.parse(startDate, formatter);
		LocalDateTime end = LocalDateTime.parse(endDate, formatter);

		try {
			List<Glucose> entities = glucoseRepository
				.findByCgm_DexcomIdAndRecordedAtBetween(dexcomId, start, end);
			return entities.stream()
				.map(GlucoseConverter::EntityToDto)
				.toList();
		} catch (Exception e) {
			log.error("getMyEgvs: DB 조회 실패 (dexcomId={}, {}~{})", dexcomId, startDate, endDate, e);
			throw new BusinessException(GlobalErrorCodes.INTERNAL_SERVER_ERROR);
		}
	}

	public List<GlucoseDto> getMyAllEgvs(int userId) {
		int dexcomId = cgmService.getDexcomId(userId);
		log.info("getMyAllEgvs: dexcomId={}", dexcomId);
		try {
			List<Glucose> entities = glucoseRepository.findByCgm_DexcomId(dexcomId);
			return entities.stream()
				.map(GlucoseConverter::EntityToDto)
				.toList();
		} catch (Exception e) {
			log.error("getMyAllEgvs: DB 조회 실패 (dexcomId={})", dexcomId, e);
			throw new BusinessException(GlobalErrorCodes.INTERNAL_SERVER_ERROR);
		}
	}

	public void getSpikeEgvs(int userId, String startDate) {
		int dexcomId = cgmService.getDexcomId(userId);
		if (startDate == null) {
			log.error("getMyEgvs: 기간 파라미터 누락");
			throw new BusinessException(GlobalErrorCodes.DEXCOM205_INVALID_PERIOD);
		}

		log.info("getSpikeEgvs: dexcomId={}, startDate={}", dexcomId, startDate);

		DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;
		LocalDateTime start = LocalDateTime.parse(startDate, formatter).minusMinutes(30);
		LocalDateTime end = LocalDateTime.parse(startDate, formatter).plusHours(2);

		try {
			List<Glucose> entities = glucoseRepository
				.findByCgm_DexcomIdAndRecordedAtBetween(dexcomId, start, end);
			int minValue = entities.stream()
				.mapToInt(Glucose::getValue)
				.min()
				.orElse(Integer.MAX_VALUE);

			int maxValue = entities.stream()
				.mapToInt(Glucose::getValue)
				.max()
				.orElse(Integer.MIN_VALUE);

			int spike = maxValue - minValue;

			LocalDateTime todayStart = LocalDate.now().atStartOfDay();
			LocalDateTime todayEnd = todayStart.plusDays(1);
			MealTime existing = mealTimeRepository
				.findTopByDexcomIdAndStartTimeBetweenOrderBySpikeValueDesc(dexcomId, todayStart, todayEnd)
				.orElse(null);

			if (existing == null) {
				MealTime newRecord = MealTime.builder()
					.dexcomId(dexcomId)
					.mealType("식사") // 또는 외부에서 파라미터로 받는 타입
					.startTime(LocalDateTime.parse(startDate, formatter))
					.spikeValue(spike)
					.build();
				mealTimeRepository.save(newRecord);
				log.info("새로운 MealTime 저장: spike = {}", spike);

			} else if (existing.getSpikeValue() < spike) {
				existing.setSpikeValue(spike);
				existing.setStartTime(LocalDateTime.parse(startDate, formatter));
				mealTimeRepository.save(existing);
				log.info("MealTime 갱신됨: spike {} → {}", existing.getSpikeValue(), spike);
			} else {
				log.info("스파이크가 기존보다 작아 저장하지 않음 (기존={}, 새로={})", existing.getSpikeValue(), spike);
			}
		} catch (Exception e) {
			log.error("getMyAllEgvs: DB 조회 실패 (dexcomId={})", dexcomId, e);
			throw new BusinessException(GlobalErrorCodes.INTERNAL_SERVER_ERROR);
		}
	}

	public int getHighestSpike(int userId, String startDate) {
		try {
			int dexcomId = cgmService.getDexcomId(userId);

			// 하루 기준 범위 구하기 (00:00 ~ 23:59)
			LocalDate date = LocalDate.parse(startDate, DateTimeFormatter.ISO_DATE);
			LocalDateTime startOfDay = date.atStartOfDay();
			LocalDateTime endOfDay = startOfDay.plusDays(1);

			Optional<MealTime> maxSpikeMeal = mealTimeRepository
				.findTopByDexcomIdAndStartTimeBetweenOrderBySpikeValueDesc(dexcomId, startOfDay, endOfDay);

			if (maxSpikeMeal.isPresent()) {
				return maxSpikeMeal.get().getSpikeValue();
			} else {
				log.warn("getHighestSpike: 해당 날짜에 MealTime 데이터 없음 (userId={}, date={})", userId, startDate);
				return 0; // 또는 예외 처리도 가능
			}
		} catch (Exception e) {
			log.error("getHighestSpike: 오류 발생 (userId={}, date={})", userId, startDate, e);
			throw new BusinessException(GlobalErrorCodes.INTERNAL_SERVER_ERROR);
		}
	}

	public Map<String, Long> getGlucoseLevelCounts(int userId) {
		int dexcomId = cgmService.getDexcomId(userId);

		log.info("getGlucoseLevelCounts: dexcomId={}", dexcomId);
		try {
			List<Glucose> list = glucoseRepository.findByCgm_DexcomId(dexcomId);
			return list.stream()
				.map(g -> GlucoseLevel.getLevel(g.getValue()))
				.collect(Collectors.groupingBy(level -> level, Collectors.counting()));
		} catch (Exception e) {
			log.error("getGlucoseLevelCounts: DB 조회 실패 (dexcomId={})", dexcomId, e);
			throw new BusinessException(GlobalErrorCodes.INTERNAL_SERVER_ERROR);
		}
	}
}