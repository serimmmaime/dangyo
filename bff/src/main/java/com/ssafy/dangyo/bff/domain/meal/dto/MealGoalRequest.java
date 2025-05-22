package com.ssafy.dangyo.bff.domain.meal.dto;

import lombok.Data;

@Data
public class MealGoalRequest {
    private String createdAt;         // yyyy-MM-dd HH:mm
    private Float standardWeight;     // kg
    private Float goalCalories;
    private Float goalCarbs;
    private Float goalProtein;
    private Float goalFat;
    private Float goalSugar;
}
