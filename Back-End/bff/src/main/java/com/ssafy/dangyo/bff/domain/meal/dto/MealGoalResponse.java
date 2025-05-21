package com.ssafy.dangyo.bff.domain.meal.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class MealGoalResponse {
    private Float standardWeight;
    private Float goalCalories;
    private Float goalCarbs;
    private Float goalProtein;
    private Float goalFat;
    private Float goalSugar;
}
