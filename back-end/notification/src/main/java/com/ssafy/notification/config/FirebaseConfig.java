package com.ssafy.notification.config;

import java.io.IOException;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;

@Configuration
public class FirebaseConfig {

	@Bean
	public FirebaseApp firebaseApp() throws IOException {
		var apps = FirebaseApp.getApps();
		if (!apps.isEmpty()) {
			return FirebaseApp.getInstance();
		}

		var serviceAccount = new ClassPathResource("dangyo.json").getInputStream();
		var options = FirebaseOptions.builder()
			.setCredentials(GoogleCredentials.fromStream(serviceAccount))
			.build();
		return FirebaseApp.initializeApp(options);
	}
}
