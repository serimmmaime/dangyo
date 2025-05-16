package com.ssafy.dangyo.meal.dto;

import lombok.Data;
import java.util.List;

@Data
public class MealRegisterRequest {

    private Integer userId;             // 사용자 ID
    private String mealTime;         // 식사 시간 (예: "2025-05-08 08:00")
    private Integer mealIndex;       // 1=아침, 2=점심, 3=저녁, 4+=간식
    private String memo;             // 사용자 메모 (선택)
    private List<MealFoodDto> foods; // 음식 리스트
    private List<String> imageUrls;       // S3나 서버 경로
    private List<String> base64Images;    // 원본 인코딩된 base64 이미지


    @Data
    public static class MealFoodDto {
        private String name;            // 음식 이름
        private Float amount;           // 섭취량 (g 또는 인분)
        private Float netCarbs;         // 순탄수화물
        private Float dietaryFiber;     // 식이섬유
        private Float sugar;            // 당류
        private Float protein;          // 단백질
        private Float fat;              // 지방
        private Float calories;         // 칼로리
        private Integer foodId;         // 음식 고유 ID
    }
}
