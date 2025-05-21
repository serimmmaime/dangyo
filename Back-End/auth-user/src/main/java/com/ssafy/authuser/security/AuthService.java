package com.ssafy.authuser.security;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ssafy.authuser.dto.SocialSignupDto;
import com.ssafy.authuser.entity.User;
import com.ssafy.authuser.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {
	private final UserRepository userRepository;

	@Transactional
	public SocialSignupDto.Response signup(int userId, SocialSignupDto.Request socialSignupDto) {
		User user = userRepository.findById(userId).orElse(null);
		if (user == null) {
			return null;
		}
		User updated = user.toBuilder()
			.email(socialSignupDto.email())
			.name(socialSignupDto.name())
			.nickname(socialSignupDto.nickname())
			.gender(socialSignupDto.gender())
			.birthdate(socialSignupDto.birthdate())
			.height(socialSignupDto.height())
			.weight(socialSignupDto.weight())
			.build();

		userRepository.save(updated);

		return SocialSignupDto.Response.builder()
			.userId(updated.getId())
			.build();
	}
}
