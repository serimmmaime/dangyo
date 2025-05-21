package com.ssafy.dangyo.meal.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;

import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class MealResponse {

    private Integer mealId;
    private Integer userId;
    private String mealTime;
    private Integer mealIndex;
    private String createdAt;
    private String memo;
    private List<MealFoodDto> foods;
    private List<String> imageUrls;
    private List<String> base64Images;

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
        private Integer foodId;
    }
}
