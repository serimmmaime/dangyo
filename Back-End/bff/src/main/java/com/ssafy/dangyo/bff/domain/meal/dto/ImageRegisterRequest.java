package com.ssafy.dangyo.bff.domain.meal.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.util.List;

// 이미지 기반 음식명 받은 이후 식단 등록 요청 DTO
@Data
public class ImageRegisterRequest {


    private String mealTime;       // 예: "2025-05-07 08:00"
    private Integer mealIndex;     // 1: 아침, 2: 점심, 3: 저녁, 4+: 간식
    private String memo;           // 선택 사항


    private List<FoodAmountDto> foods;

    private List<String> base64Images; // 원본 인코딩된 base64 이미지
    private List<String> imageUrls;  // S3 업로드된 이미지 URL

    @Data
    public static class FoodAmountDto {
        private String name;    // GPT가 추출한 음식 이름 (수정 가능)
        private Float amount;   // 사용자가 입력한 양 (g)
    }
}
