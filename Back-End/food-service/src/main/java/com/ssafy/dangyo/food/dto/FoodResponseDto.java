package com.ssafy.dangyo.food.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FoodResponseDto {
    private Integer foodId;
    private String foodName;
    private Float carbs;
    private Float netCarbs;
    private Float dietaryFiber;
    private Float sugar;
    private Float protein;
    private Float fat;
    private Float calories;
    private Float amount;
}