package com.ssafy.notification.config;

import java.io.IOException;
import java.util.List;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import com.google.auth.oauth2.GoogleCredentials;
import com.google.auth.oauth2.AccessToken;

@Configuration
public class GoogleAuthConfig {

	@Bean
	public GoogleCredentials googleCredentials() throws IOException {
		var stream = new ClassPathResource("dangyo.json").getInputStream();
		// FCM HTTP v1 스코프로 토큰 요청
		return GoogleCredentials
			.fromStream(stream)
			.createScoped(List.of("https://www.googleapis.com/auth/firebase.messaging"));
	}

	/**
	 * FCM HTTP v1 전송에 사용할 액세스 토큰을 반환.
	 * GoogleCredentials.refreshIfExpired()를 호출해 자동 갱신됨.
	 */
	@Bean
	public String fcmAccessToken(GoogleCredentials creds) throws IOException {
		creds.refreshIfExpired();
		AccessToken token = creds.getAccessToken();
		return token.getTokenValue();
	}
}
