package com.ssafy.apigateway.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.ssafy.apigateway.filter.JwtAuthenticationFilter;

@Configuration
public class GatewayConfig {

	@Autowired
	private JwtAuthenticationFilter jwtFilter;

	@Bean
	public RouteLocator customRoutes(RouteLocatorBuilder builder) {
		return builder.routes()
			.route("login", r -> r
				.path("/api/v1/oauth2/code/**", "/oauth2/**","/login/oauth2/**", "/v3/api-docs/api/v1/authuser/**", "**/swagger-ui/**", "/webjars/**")
				.uri("lb://AUTH-USER")
			)
			.route("dexcomlogin", r -> r
				.path("/api/v1/glucose/auth", "/api/v1/glucose/code/**")
				.uri("lb://GLUCOSE")
			)
			.route("glucose-doc", r -> r
				.path("/v3/api-docs/api/v1/glucose", "/v3/api-docs/api/v1/glucose/**")
				.uri("lb://GLUCOSE")
			)
				.route("auth_user", r -> r
					.path("/api/v1/authuser/**")
					.filters(f -> f.filter(jwtFilter))
					.uri("lb://AUTH-USER")
				)
			.route("notification", r -> r
				.path("/api/v1/notification/**")
				.filters(f -> f.filter(jwtFilter))
				.uri("lb://NOTIFICATION")
			)
			.route("notification", r -> r
				.path("/v3/api-docs/api/v1/notification", "/v3/api-docs/api/v1/notification/**")
				.uri("lb://NOTIFICATION")
			)
				.route("mobile_bff", r -> r
					.path("/api/v1/foods/**", "/api/v1/meals/**", "/api/v1/reports/**", "api/v1/challenge/**", "/api/v1/notification/**", "/api/v1/bfftest/**")
					.filters(f -> f.filter(jwtFilter))
					.uri("lb://BFF")
				)
				.route("glucose", r -> r
					.path("/api/v1/glucose/**")
					.filters(f -> f.filter(jwtFilter))
				.uri("lb://GLUCOSE")
			)
			.route("glucose-doc", r -> r
				.path("/v3/api-docs/api/v1/glucose", "/v3/api-docs/api/v1/glucose/**")
				.uri("lb://GLUCOSE")
			)
			.route("test", r -> r
				.path("/test/**")
				.filters(f -> f.filter(jwtFilter))
				.uri("lb://TEST")
			)
			.route("test-doc", r -> r
				.path("/v3/api-docs/test/**")
				.uri("lb://TEST")
			)
			.build();
	}
}
