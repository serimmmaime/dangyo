package com.ssafy.notification.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class WebClientConfig {

	@Bean
	public WebClient fcmWebClient() {
		return WebClient.builder()
			.baseUrl("https://fcm.googleapis.com/v1")
			.build();
	}
}
