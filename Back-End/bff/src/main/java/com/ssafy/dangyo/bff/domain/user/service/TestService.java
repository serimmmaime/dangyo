package com.ssafy.dangyo.bff.domain.user.service;

import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.ssafy.dangyo.bff.domain.user.dto.InfoDto;

import jakarta.ws.rs.core.HttpHeaders;
import lombok.RequiredArgsConstructor;
import reactor.core.publisher.Mono;

@Service
@RequiredArgsConstructor
public class TestService {
	private final WebClient authUserWebClient;
	private final WebClient testWebClient;

	public Mono<InfoDto.Response> getInfo(String authorization, int userId) {
		return authUserWebClient
			.get()
			.uri("/api/v1/authuser/info")
			.header(HttpHeaders.AUTHORIZATION, authorization)
			.header("X-User-Id", String.valueOf(userId))
			.retrieve()
			.bodyToMono(InfoDto.Response.class);
	}

	public Mono<?> getTest(String authorization, int userId) {
		InfoDto.Response info = authUserWebClient
			.get()
			.uri("/api/v1/authuser//info")
			.header(HttpHeaders.AUTHORIZATION, authorization)
			.header("X-User-Id", String.valueOf(userId))
			.retrieve()
			.bodyToMono(InfoDto.Response.class)
			.block();
		String test = testWebClient
			.get()
			.uri("/test/hello")
			.header(HttpHeaders.AUTHORIZATION, authorization)
			.header("X-User-Id", String.valueOf(userId))
			.retrieve()
			.bodyToMono(String.class)
			.block();

		return Mono.just(test);
	}
}
