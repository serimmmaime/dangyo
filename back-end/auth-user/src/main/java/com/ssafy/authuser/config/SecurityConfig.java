package com.ssafy.authuser.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;

import com.ssafy.authuser.security.CustomOAuth2UserService;
import com.ssafy.authuser.security.OAuth2SuccessHandler;

import lombok.RequiredArgsConstructor;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

	private final CustomOAuth2UserService oAuth2UserService;
	private final OAuth2SuccessHandler oAuth2SuccessHandler;

	@Bean
	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
		http
			.csrf(AbstractHttpConfigurer::disable)
			.formLogin(AbstractHttpConfigurer::disable)
			.httpBasic(AbstractHttpConfigurer::disable)
			.exceptionHandling(ex -> ex
				// /api/** 호출에 대해 토큰 없으면 401
				.defaultAuthenticationEntryPointFor(
					new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED),
					new AntPathRequestMatcher("/api/**")
				)
			)
			.authorizeHttpRequests(auth -> auth
				.requestMatchers("/login", "/oauth2/**", "/api/v1/oauth2/code/**", "/api/v1/authuser/**", "/v3/api-docs/**",
					// "/**/swagger-ui/**",
					"*",
					"/api/v1/glucose/code/**",
					"/webjars/**").permitAll()
					.requestMatchers("*").permitAll()
				// .anyRequest().authenticated()
			)
			.oauth2Login(oauth -> oauth
				.loginPage("/login")
				.authorizationEndpoint(a ->
					a.baseUri("/oauth2/authorization")    // 기본 엔드포인트
				)
				.redirectionEndpoint(r ->
					r.baseUri("/api/v1/oauth2/code/*")
				)
				.userInfoEndpoint(u -> u.userService(oAuth2UserService))
				.successHandler(oAuth2SuccessHandler)
			);

		return http.build();
	}
}