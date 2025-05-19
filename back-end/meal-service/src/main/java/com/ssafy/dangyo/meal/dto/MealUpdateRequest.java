package com.ssafy.dangyo.meal.dto;

import lombok.Data;
import java.util.List;

@Data
public class MealUpdateRequest {

    private String mealTime;
    private Integer mealIndex;
    private String memo;
    private List<MealFoodDto> foods;

    @Data
    public static class MealFoodDto {
        private String name;
        private Float amount;
        private Float netCarbs;
        private Float dietaryFiber;
        private Float sugar;
        private Float protein;
        private Float fat;
        private Float calories;
        private Integer foodId;  // JSON 기록 시 필요
    }
}
