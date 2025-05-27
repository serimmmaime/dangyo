package com.ssafy.authuser.security;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ssafy.authuser.dto.SocialSignupDto;
import com.ssafy.authuser.entity.AuthSocial;
import com.ssafy.authuser.entity.User;
import com.ssafy.authuser.repository.AuthSocialRepository;
import com.ssafy.authuser.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {
	private final UserRepository userRepository;
	private final AuthSocialRepository authSocialRepository;
	private final JwtUtil jwtUtil;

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

	public String loginWithKakao(String kakaoToken) {
		// 2) 우리 DB에 회원이 있는지 검사
		// AuthSocial authSocial = authSocialRepository.findBySocialAccountAndSocialType(kakaoToken, "KAKAO")
		// 	.orElseThrow(() -> new RuntimeException("소셜 계정이 존재하지 않습니다."));

		AuthSocial authSocial = authSocialRepository.findBySocialAccountAndSocialType(kakaoToken, "KAKAO")
			.orElseGet(() -> {
				User u = User.builder()
					.createdAt(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")))
					.build();
				userRepository.save(u);
				AuthSocial newAuthSocial = AuthSocial.builder()
					.user(u)
					.socialAccount(kakaoToken)
					.socialType("KAKAO")
					.build();
				return authSocialRepository.save(newAuthSocial);
			});

		// 3) 카카오 프로필 정보 가져오기
		User user = authSocial.getUser();
		AuthSocial social = authSocialRepository.findBySocialAccountAndSocialType(kakaoToken, "KAKAO")
			.orElseThrow(() -> new RuntimeException("소셜 계정이 존재하지 않습니다."));

		// 3) JWT 발급 (예: 유저 PK와 역할을 페이로드에)
		return jwtUtil.createToken(social.getSocialAccount(), social.getSocialType(), user.getId());
	}
}
