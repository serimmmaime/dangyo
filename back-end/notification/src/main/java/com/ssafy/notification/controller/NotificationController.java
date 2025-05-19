package com.ssafy.notification.controller;

import java.io.IOException;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ssafy.notification.entity.Notification;
import com.ssafy.notification.service.NotificationService;

import lombok.Data;
import lombok.Getter;
import lombok.extern.slf4j.Slf4j;
import reactor.core.publisher.Mono;

@Slf4j
@CrossOrigin(origins = "http://localhost:8000")
@RestController
@RequestMapping("/api/v1/notification")
public class NotificationController {
	private final NotificationService svc;

	public NotificationController(NotificationService svc) {
		this.svc = svc;
	}

	@PostMapping("/register-token")
	public ResponseEntity<Void> register(@RequestBody RegisterTokenReq req) {
		svc.registerToken(req.getUserId(), req.getToken());
		return ResponseEntity.ok().build();
	}

	@PostMapping("/send")
	public Mono<ResponseEntity<Void>> send(@RequestBody SendNotificationReq req) throws IOException {
		return svc.sendNotification(req.getUserId(), req.getTitle(), req.getBody())
			.thenReturn(ResponseEntity.ok().build());
	}

	@GetMapping("/lists")
	public ResponseEntity<List<Notification>> getNotifications(@RequestBody int userId) {
		List<Notification> notifications = svc.getNotifications(userId);
		return ResponseEntity.ok(notifications);
	}

	@Data
	@Getter
	static class RegisterTokenReq {
		private int userId;
		private String token;
	}

	@Data
	static class SendNotificationReq  {
		private int userId;
		private String title, body;
	}
}
