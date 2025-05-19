package com.ssafy.dangyo.meal.dto;

import lombok.Data;

@Data
public class DailyReportRequest {
    private float carbs;
    private float protein;
    private float fat;
    private float sugar;
    private String date;
}