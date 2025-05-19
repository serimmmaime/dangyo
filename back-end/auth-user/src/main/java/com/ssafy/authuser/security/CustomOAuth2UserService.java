package com.ssafy.authuser.security;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Map;

import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserService;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import com.ssafy.authuser.entity.AuthSocial;
import com.ssafy.authuser.entity.User;
import com.ssafy.authuser.repository.AuthSocialRepository;
import com.ssafy.authuser.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CustomOAuth2UserService
	implements OAuth2UserService<OAuth2UserRequest, OAuth2User> {

	private final UserRepository userRepository;
	private final AuthSocialRepository authRepository;

	@Override
	public OAuth2User loadUser(OAuth2UserRequest req) throws OAuth2AuthenticationException {
		OAuth2User oAuth2User = new DefaultOAuth2UserService().loadUser(req);
		Map<String, Object> attr = oAuth2User.getAttributes();

		String socialType = req.getClientRegistration().getRegistrationId().toUpperCase();
		String socialAccount = attr.get("id").toString();

		// 이미 가입된 소셜 계정인지 확인
		boolean exists = authRepository.existsBySocialAccountAndSocialType(socialAccount, socialType);
			if (!exists) {
				// 사용자 엔티티 최소 생성
				User newUser = userRepository.save(User.builder()
					.createdAt(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")))
					.build());
				// AuthSocial 에 연동
				authRepository.save(AuthSocial.builder()
					.user(newUser)
					.socialAccount(socialAccount)
				.socialType(socialType)
				.build());
		}
		return oAuth2User;
	}
}