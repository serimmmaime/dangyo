package com.ssafy.dangyo.bff.domain.user.dto;

import lombok.Builder;

public class InfoDto {
	@Builder
	public record Request(
		String nickname,
		float height,
		float weight
	){}

	@Builder
	public record Response(
		String name,
		String nickname,
		boolean gender,
		String birthdate,
		float height,
		float weight
	){}
}
