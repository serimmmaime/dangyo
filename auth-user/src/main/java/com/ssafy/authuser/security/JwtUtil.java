package com.ssafy.authuser.security;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Date;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {
	@Value("${spring.jwt.secret}")
	private String secret;

	// 토큰 생성: socialAccount를 subject, socialType/isProfileComplete는 claim으로
	public String createToken(String socialAccount, String socialType, int userId) {
		return Jwts.builder()
			.setSubject(socialAccount)
			.claim("socialType", socialType)
			.claim("userId", String.valueOf(userId))
			.setIssuedAt(new Date())
			.setExpiration(Date.from(Instant.now().plus(12, ChronoUnit.HOURS)))
			.signWith(Keys.hmacShaKeyFor(secret.getBytes()), SignatureAlgorithm.HS256)
			.compact();
	}

	// 토큰 파싱: 모든 claim 쉽게 꺼내기
	public Claims getClaims(String token) {
		return Jwts.parserBuilder()
			.setSigningKey(secret.getBytes())
			.build()
			.parseClaimsJws(token)
			.getBody();
	}
}
