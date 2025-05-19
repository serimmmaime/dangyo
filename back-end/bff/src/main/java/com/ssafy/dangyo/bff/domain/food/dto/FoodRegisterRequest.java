package com.ssafy.dangyo.bff.domain.food.dto;

import lombok.Data;

@Data
public class FoodRegisterRequest {
    private String foodName;
    private Float amount;
    private Float calories;
    private Float carbohydrates;
    private Float netCarbohydrates;
    private Float dietaryFiber;
    private Float sugar;
    private Float protein;
    private Float fat;
}
