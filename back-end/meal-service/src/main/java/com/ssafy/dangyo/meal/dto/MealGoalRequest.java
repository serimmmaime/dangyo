package com.ssafy.dangyo.meal.dto;

import lombok.Data;

@Data
public class MealGoalRequest {
    private Float standardWeight;
    private Float goalCalories;
    private Float goalCarbs;
    private Float goalProtein;
    private Float goalFat;
    private Float goalSugar;
    private String createdAt;
}
