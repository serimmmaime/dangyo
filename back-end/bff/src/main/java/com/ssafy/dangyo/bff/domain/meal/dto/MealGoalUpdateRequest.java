package com.ssafy.dangyo.bff.domain.meal.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class MealGoalUpdateRequest {
    @Schema(hidden = true)
    private Float goalCalories;
    private Float goalCarbs;
    private Float goalProtein;
    private Float goalFat;
    private Float goalSugar;
    @Schema(hidden = true)
    private String createdAt;
}
