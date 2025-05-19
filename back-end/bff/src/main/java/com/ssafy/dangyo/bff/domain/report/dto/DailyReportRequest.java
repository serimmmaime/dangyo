package com.ssafy.dangyo.bff.domain.report.dto;

import lombok.Data;

@Data
public class DailyReportRequest {
    private float carbs;
    private float protein;
    private float fat;
    private float sugar;
    private String date;

    private boolean gender;  // "M" or "F"
    private int age;        // 생년월일로 계산된 나이
}
