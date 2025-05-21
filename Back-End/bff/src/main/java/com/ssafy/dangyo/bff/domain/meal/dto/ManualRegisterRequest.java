package com.ssafy.dangyo.bff.domain.meal.dto;

import lombok.Data;

import java.util.List;

@Data
public class ManualRegisterRequest {

    // 식사 정보
    private String mealTime;     // 2025-05-07 12:30
    private Integer mealIndex;   // 1=아침, 2=점심, 3=저녁, 4=간식
    private String memo;         // 사용자 메모 (선택)

    // 음식 리스트
    private List<ManualFoodDto> foods;

    @Data
    public static class ManualFoodDto {
        private String name;     // 음식 이름
        private Float amount;    // 입력한 섭취량 (g 또는 인분)
    }
}
