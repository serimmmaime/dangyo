package com.ssafy.dangyo.meal.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DailyReportResponse {
    private String date;
    private float calories;
    private float carbs;
    private float protein;
    private float fat;
    private float sugar;
    private float goalCalories;
    private float goalCarbs;
    private float goalProtein;
    private float goalFat;
    private float goalSugar;
}
