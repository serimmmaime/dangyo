package com.ssafy.dangyo.bff.domain.user.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ssafy.dangyo.bff.domain.user.dto.InfoDto;
import com.ssafy.dangyo.bff.domain.user.service.TestService;

import lombok.RequiredArgsConstructor;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/v1/bfftest")
@RequiredArgsConstructor
public class TestController {
	private final TestService testService;

	@GetMapping("/test")
	public Mono<InfoDto.Response> getInfo(
		@RequestHeader("Authorization") String authorization,
		@RequestHeader("X-User-Id") int userId
	) {
		return testService.getInfo(authorization, userId);
	}

	@GetMapping("/test2")
	public Mono<?> getTest(
		@RequestHeader("Authorization") String authorization,
		@RequestHeader("X-User-Id") int userId
	) {
		return testService.getTest(authorization, userId);
	}
}
