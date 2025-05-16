package com.ssafy.dangyo.meal.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MealResponse {

    private int mealId;
    private int userId;
    private String mealTime;
    private int mealIndex;
    private String createdAt;
    private String memo;
    private List<MealFoodDto> foods;
    private List<String> imageUrls;
    private List<String> base64Images;

    @Data
    public static class MealFoodDto {
        private String name;
        private float amount;
        private float netCarbs;
        private float dietaryFiber;
        private float sugar;
        private float protein;
        private float fat;
        private float calories;
        private int foodId;
    }
}
