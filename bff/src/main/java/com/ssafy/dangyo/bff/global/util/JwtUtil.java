// package com.ssafy.dangyo.bff.global.util;
//
// import io.jsonwebtoken.Claims;
// import io.jsonwebtoken.Jwts;
// import io.jsonwebtoken.security.Keys;
// import jakarta.annotation.PostConstruct;
// import lombok.RequiredArgsConstructor;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.stereotype.Component;
//
// import java.nio.charset.StandardCharsets;
// import java.security.Key;
//
// /**
//  * Gateway에서 유효성 검증은 끝났다고 가정,
//  * BFF는 토큰에서 userId, role 등 claims만 추출
//  */
// @Component
// @RequiredArgsConstructor
// public class JwtUtil {
//
//     @Value("${jwt.secret}")
//     private String injectedSecret;
//
//     private static String SECRET_KEY;
//
//     @PostConstruct
//     public void init() {
//         SECRET_KEY = injectedSecret;
//     }
//
//     public static Claims parse(String token) {
//         return parse(token, SECRET_KEY);
//     }
//
//     public static Claims parse(String token, String secret) {
//         Key key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
//         return Jwts.parserBuilder()
//                 .setSigningKey(key)
//                 .build()
//                 .parseClaimsJws(token.replace("Bearer ", ""))
//                 .getBody();
//     }
// }
