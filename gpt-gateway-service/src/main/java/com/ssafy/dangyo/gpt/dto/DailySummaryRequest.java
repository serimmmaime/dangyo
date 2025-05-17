package com.ssafy.dangyo.gpt.dto;

import lombok.Data;

@Data
public class DailySummaryRequest {
    private float carbs;
    private float protein;
    private float fat;
    private float sugar;
    private float goalCarbs;
    private float goalProtein;
    private float goalFat;
    private float goalSugar;
    private boolean gender;     // true: male, false: female
    private int age;
    private String date;
}