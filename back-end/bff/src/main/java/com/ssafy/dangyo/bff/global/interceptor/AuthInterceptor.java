// package com.ssafy.dangyo.bff.global.interceptor;
//
// import com.ssafy.dangyo.bff.global.util.JwtUtil;
// import io.jsonwebtoken.Claims;
// import jakarta.servlet.http.HttpServletRequest;
// import jakarta.servlet.http.HttpServletResponse;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.http.HttpHeaders;
// import org.springframework.stereotype.Component;
// import org.springframework.web.servlet.HandlerInterceptor;
//
//
// /**
//  * 필요에 따라 수정할 것 - 기본 파일 구조 세팅 위해 작성
//  * 모든 /api 요청에 대해 JWT에서 userId를 추출하여 request 속성에 저장
//  */
// @Component
// public class AuthInterceptor implements HandlerInterceptor {
//
//     @Value("${jwt.secret}")
//     private String secret;
//
//     @Override
//     public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
//         String token = request.getHeader(HttpHeaders.AUTHORIZATION);
//         if (token == null || token.isBlank()) {
//             response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
//             return false;
//         }
//         try {
//             Claims claims = JwtUtil.parse(token, secret);
//             request.setAttribute("userId", Long.valueOf(claims.get("userId").toString()));
//             return true;
//         } catch (Exception e) {
//             response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
//             return false;
//         }
//     }
// }
