package com.ssafy.notification.service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.reactive.function.client.WebClient;

import com.google.auth.oauth2.GoogleCredentials;
import com.ssafy.notification.entity.Device;
import com.ssafy.notification.entity.Notification;
import com.ssafy.notification.repository.DeviceRepository;
import com.ssafy.notification.repository.NotificationRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Slf4j
@Service
@RequiredArgsConstructor
public class NotificationService {
	private final WebClient fcmClient;
	private final DeviceRepository deviceRepository;
	private final NotificationRepository notificationRepository;
	private final GoogleCredentials creds;

	@Value("${firebase.project-id}")
	private String projectId;

	@Transactional
	public void registerToken(int userId, String token) {
		if (!deviceRepository.existsByDeviceTokenAndUserId(token, userId)) {
			deviceRepository.save(Device.builder()
					.userId(userId)
					.deviceToken(token)
				.build());
		}
	}

	@Transactional
	public Mono<Void> sendNotification(int userId, String title, String body) throws IOException {
		// 1) 토큰 갱신
		creds.refreshIfExpired();
		String accessToken = creds.getAccessToken().getTokenValue();

		// 2) 사용자 디바이스 토큰 조회
		List<Device> tokens = deviceRepository.findAllByUserId(userId);

		// 3) 디바이스 토큰이 없으면 종료
		if (tokens.isEmpty()) {
			log.warn("No device tokens found for userId {}", userId);
			return Mono.empty();
		}

		// 4) 알림 저장
		System.out.println(LocalDateTime.now().toString().substring(0, 19));
		notificationRepository.save(
			Notification.builder()
				.userId(userId)
				.title(title)
				.message(body)
				.sentAt(LocalDateTime.now().toString().substring(0, 19))
				.build()
		);

		// 5) 각 토큰에 HTTP v1 API 호출
		return Flux.fromIterable(tokens)
			.flatMap(dt ->
				fcmClient.post()
					.uri("/projects/{project}/messages:send", projectId)
					.headers(h -> h.setBearerAuth(accessToken))
					.bodyValue(Map.of(
						"message", Map.of(
							"token", dt.getDeviceToken(),
							"notification", Map.of("title", title, "body", body)
						)
					))
					.retrieve()
					.onStatus(status -> status.isError(), resp ->
						resp.bodyToMono(String.class)
							.flatMap(errorBody -> {
								log.error("FCM responded with status {} and body: {}", resp.statusCode(), errorBody);
								return Mono.error(new RuntimeException("FCM error: " + errorBody));
							})
					)
					.toBodilessEntity()
					.doOnSuccess(resp -> log.info("FCM success: userId={} token={} status={}",
						userId, dt.getDeviceToken(), resp.getStatusCode()))
					.doOnError(err -> log.error("FCM failed: userId={} token={}",
						userId, dt.getDeviceToken(), err))
					.then()
			)
			.then();
	}

	public List<Notification> getNotifications(int userId) {
		return notificationRepository.findAllByUserIdOrderBySentAtDesc(userId);
	}
}
