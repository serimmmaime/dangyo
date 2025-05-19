package com.ssafy.authuser.security;

import java.io.IOException;
import java.util.Map;
import java.util.Optional;

import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.authuser.entity.AuthSocial;
import com.ssafy.authuser.repository.AuthSocialRepository;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {
	private final JwtUtil jwtUtil;
	private final AuthSocialRepository authSocialRepository;
	private final ObjectMapper objectMapper;

	@Override
	public void onAuthenticationSuccess(HttpServletRequest req,
		HttpServletResponse res,
		Authentication auth) throws IOException {
		OAuth2User user = (OAuth2User) auth.getPrincipal();

		OAuth2AuthenticationToken oauthToken = (OAuth2AuthenticationToken) auth;
		String registrationId = oauthToken.getAuthorizedClientRegistrationId();

		String socialType = registrationId.toUpperCase();
		String socialAccount = user.getAttribute("id").toString();

		AuthSocial as = authSocialRepository.findBySocialAccountAndSocialType(socialAccount, socialType)
			.orElseThrow();

		// 프로필 완료 여부: nickname 존재 여부로 판단 -> 추후 이걸 기준으로 로그인 / 추가 회원정보 기입 구분 구현 예정
		// boolean complete = as.getUser().getNickname() != null;

		String token = jwtUtil.createToken(socialAccount, socialType, as.getUser().getId());

		res.setStatus(HttpServletResponse.SC_OK);
		res.setContentType(MediaType.APPLICATION_JSON_VALUE);
		Map<String, Object> payload = Map.of(
			"token", token
		);
		// res.getWriter().write(objectMapper.writeValueAsString(payload));
		// res.getWriter().flush();

		res.setContentType("application/json");
		res.setCharacterEncoding("UTF-8");
		res.getWriter().write("{\"token\": \"" + token + "\"}");

		// res.setContentType("application/json;charset=UTF-8");
		// res.getWriter().write("{\"token\":\""+token+"\"}");
		// 프론트에서 받을 엔드포인트 (예: React 앱)
		// res.sendRedirect("http://localhost:3000/oauth2/success?token=" + token);
	}
}