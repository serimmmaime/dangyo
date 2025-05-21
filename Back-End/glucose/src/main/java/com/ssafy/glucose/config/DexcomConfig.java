package com.ssafy.glucose.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import lombok.Getter;

@Component
@Getter
public class DexcomConfig {

	@Value("${dexcom.client-id}")
	private String clientId;

	@Value("${dexcom.client-secret}")
	private String clientSecret;

	@Value("${dexcom.redirect-uri}")
	private String redirectUri;

	private final String AUTHORIZATION_ENDPOINT = "https://api.dexcom.eu/v2/oauth2/login";

	private final String TOKEN_ENDPOINT         = "https://api.dexcom.eu/v2/oauth2/token";

	private final String EGV_ENDPOINT           = "https://api.dexcom.eu/v3/users/self/egvs";

	private final String DEVICE_ENDPOINT        = "https://api.dexcom.eu/v3/users/self/devices";
}

