package com.ssafy.dangyo.bff.domain.report.service;

import com.ssafy.dangyo.bff.domain.report.dto.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.LocalDate;
import java.time.Period;

@Service
@RequiredArgsConstructor
public class DailyReportService {

    private final WebClient authUserWebClient;
    private final WebClient mealWebClient;
    private final WebClient gptWebClient;
    private final WebClient reportWebClient;

    private int calculateAge(String birthDate) {
        return Period.between(LocalDate.parse(birthDate), LocalDate.now()).getYears();
    }

    public DailyReportResponse generateDailySummary(int userId, String date) {
        // 1. 사용자 정보 조회 (성별 + 생년 → 나이)
        UserInfoResponse userInfo = authUserWebClient.get()
                .uri("/users/" + userId)
                .retrieve()
                .bodyToMono(UserInfoResponse.class)
                .block();

        int age = calculateAge(userInfo.getBirthDate());

        // 2. 식단 요약 조회
        DailyReportRequest request = mealWebClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/meals/daily")
                        .queryParam("userId", userId)
                        .queryParam("date", date)
                        .build())
                .retrieve()
                .bodyToMono(DailyReportRequest.class)
                .block();

        request.setGender(userInfo.getGender());
        request.setAge(age);

        // 3. GPT 분석 요청
        String summary = gptWebClient.post()
                .uri("/gpt/daily")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(String.class)
                .block();

        // 4. 저장 요청
        reportWebClient.post()
                .uri("/reports")
                .bodyValue(DailyReportResponse.builder()
                        .summary(summary)
                        .carbs(request.getCarbs())
                        .protein(request.getProtein())
                        .fat(request.getFat())
                        .sugar(request.getSugar())
                        .date(date)
                        .build())
                .retrieve()
                .toBodilessEntity()
                .block();

        // 5. 최종 응답
        return DailyReportResponse.builder()
                .summary(summary)
                .carbs(request.getCarbs())
                .protein(request.getProtein())
                .fat(request.getFat())
                .sugar(request.getSugar())
                .date(date)
                .build();
    }
}
