package com.ssafy.apigateway.filter;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import reactor.core.publisher.Mono;

@Component
public class JwtAuthenticationFilter implements GatewayFilter {

	@Value("${jwt.secret}")
	private String secret;

	@Override
	public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
		ServerHttpRequest req = exchange.getRequest();
		String token = resolveToken(req);

		if (token == null || !validate(token)) {
			ServerHttpResponse res = exchange.getResponse();
			res.setStatusCode(HttpStatus.UNAUTHORIZED);
			return res.setComplete();
		}

		Claims claims = getClaims(token);
		String socialType = claims.get("socialType", String.class);
		String socialAccount = claims.getSubject();
		String userId = claims.get("userId", String.class);

		ServerHttpRequest mutated = req.mutate()
			.header("X-User-Type", socialType)
			.header("X-User-Account", socialAccount)
			.header("X-User-Id", userId)
			.build();

		return chain.filter(exchange.mutate().request(mutated).build());
	}

	private String resolveToken(ServerHttpRequest request) {
		String auth = request.getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
		if (auth != null && auth.startsWith("Bearer ")) {
			return auth.substring(7);
		}
		return null;
	}

	private boolean validate(String token) {
		try {
			getClaims(token);
			return true;
		} catch (Exception e) {
			return false;
		}
	}

	private Claims getClaims(String token) {
		return Jwts.parserBuilder()
			.setSigningKey(secret.getBytes())
			.build()
			.parseClaimsJws(token)
			.getBody();
	}
}