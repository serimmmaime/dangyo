package com.ssafy.dangyo.report.domain.food.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class DailyReportResponse {

    @Schema(description = "사용자 ID")
    private int userId;

    @Schema(description = "분석 날짜 (YYYY-MM-DD)")
    private String date;

    @Schema(description = "총 탄수화물 (g)")
    private float carbs;

    @Schema(description = "총 단백질 (g)")
    private float protein;

    @Schema(description = "총 지방 (g)")
    private float fat;

    @Schema(description = "총 당류 (g)")
    private float sugar;

    @Schema(description = "GPT 생성 피드백")
    private String summary;
}
