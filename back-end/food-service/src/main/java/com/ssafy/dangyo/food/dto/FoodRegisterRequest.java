package com.ssafy.dangyo.food.dto;

import lombok.Data;

@Data
public class FoodRegisterRequest {
    private String foodName;
    private Float amount;
    private Float calories;
    private Float carbs;
    private Float netCarbs;
    private Float dietaryFiber;
    private Float sugar;
    private Float protein;
    private Float fat;
}
