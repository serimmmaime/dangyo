package com.ssafy.authuser.dto;

import lombok.Builder;

public class SocialSignupDto {
	@Builder
	public record Request(
		String email,
		String name,
		String nickname,
		boolean gender,
		String birthdate,
		float height,
		float weight
	){}

	@Builder
	public record Response(
		int userId
	){}
}
