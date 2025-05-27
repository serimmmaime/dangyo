package com.ssafy.authuser.dto;

public class MobileDto {
	// request
	public record Request(String kakaoAccessToken) {}

	// response
	public record Response(String jwtToken) {}
}
