package com.ssafy.dangyo.report.domain.food.dto;

import lombok.Data;

@Data
public class DailyReportRegisterRequest {

    private Float calories;
    private Float carbs;
    private Float protein;
    private Float fat;
    private Float sugar;

    private Float goalCarbs;
    private Float goalProtein;
    private Float goalFat;
    private Float goalSugar;

    private String summary;     // GPT 한줄 요약
    private String createdAt;   // yyyy-MM-dd
}
