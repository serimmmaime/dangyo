package com.ssafy.dangyo.meal.controller;

import com.ssafy.dangyo.meal.dto.MealGoalRequest;
import com.ssafy.dangyo.meal.dto.MealGoalUpdateRequest;
import com.ssafy.dangyo.meal.dto.MealGoalResponse;
import com.ssafy.dangyo.meal.service.MealGoalService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/meal-goal")
@RequiredArgsConstructor
public class MealGoalController {

    private final MealGoalService mealGoalService;

    @Operation(summary = "식단 목표 등록", description = "계산된 영양 목표를 저장합니다.")
    @PostMapping("/set")
    public void setGoal(@RequestHeader("X-User-Id") Integer userId,
                        @RequestBody MealGoalRequest request) {
        mealGoalService.save(userId, request);
    }

    @Operation(summary = "식단 목표 조회", description = "가장 최근의 식단 목표 정보를 조회합니다.")
    @GetMapping("/latest")
    public MealGoalResponse getLatestGoal(@RequestHeader("X-User-Id") Integer userId) {
        return mealGoalService.getLatest(userId);
    }

    @Operation(summary = "식단 목표 수정", description = "탄단지당 목표값을 수정합니다.")
    @PutMapping("/update")
    public void updateGoal(@RequestHeader("X-User-Id") Integer userId,
                           @RequestBody MealGoalUpdateRequest request) {
        mealGoalService.update(userId, request);
    }
}
