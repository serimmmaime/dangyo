package com.ssafy.dangyo.bff.domain.glucose.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

@Service
@RequiredArgsConstructor
public class GlucoseService {

    private final WebClient glucoseWebClient;

    public Integer getCgmId(int userId) {
        return glucoseWebClient.get()
                .uri("/api/v1/glucose/cgmId")
                .header("X-User-Id", String.valueOf(userId))
                .retrieve()
                .bodyToMono(Integer.class)
                .block();
    }
}
