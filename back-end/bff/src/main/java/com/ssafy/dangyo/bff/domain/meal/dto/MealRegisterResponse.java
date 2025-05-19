package com.ssafy.dangyo.bff.domain.meal.dto;

import lombok.Data;
import java.util.List;

@Data
public class MealRegisterResponse {

    private Long mealId;                     // 저장된 식단의 ID
    private String mealTime;
    private Integer mealIndex;
    private String memo;

    private List<FoodNutritionDto> foods;    // 인식 또는 입력된 음식 리스트

    @Data
    public static class FoodNutritionDto {
        private String name;
        private Float amount;               // 섭취량(g)
        private Float calories;
        private Float carbs;
        private Float netCarbs;
        private Float dietaryFiber;
        private Float sugar;
        private Float protein;
        private Float fat;
    }
}
