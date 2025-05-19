package com.ssafy.authuser.dto;

import lombok.Builder;

public class InfoDto {
	@Builder
	public record Request(
		String nickname,
		float height,
		float weight,
		String diabetes
	){}

	@Builder
	public record Response(
		String name,
		String nickname,
		boolean gender,
		String birthdate,
		float height,
		float weight,
		String diabetes
	){}
}
