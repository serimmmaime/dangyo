package com.ssafy.dangyo.meal.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class MealGoalUpdateRequest {

    @Schema(description = "수정할 칼로리", example = "1900", nullable = true)
    private Float goalCalories;

    @Schema(description = "수정할 탄수화물", example = "237.5")
    private Float goalCarbs;

    @Schema(description = "수정할 단백질", example = "142.5")
    private Float goalProtein;

    @Schema(description = "수정할 지방", example = "42.2")
    private Float goalFat;

    @Schema(description = "수정할 당류", example = "47.5")
    private Float goalSugar;
}
