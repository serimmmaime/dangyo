package com.ssafy.dangyo.meal.controller;

import com.ssafy.dangyo.meal.dto.DailyReportRequest;
import com.ssafy.dangyo.meal.dto.MealRegisterRequest;
import com.ssafy.dangyo.meal.dto.MealResponse;
import com.ssafy.dangyo.meal.dto.MealUpdateRequest;
import com.ssafy.dangyo.meal.service.MealService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.util.List;
@Slf4j
@RestController
@RequestMapping("api/v1/meals")
@RequiredArgsConstructor
public class MealController {

    private final MealService mealService;

    @PostMapping("/register")
    public ResponseEntity<MealResponse> register(@RequestHeader("X-User-Id") Integer userId,
                                           @RequestBody MealRegisterRequest requestDto) {
        log.info("식단 등록 요청 들어옴: {}", requestDto);
        MealResponse response = mealService.registerMeal(userId, requestDto);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/update/{mealId}")
    public ResponseEntity<String> update(@RequestHeader("X-User-Id") Integer userId,
                                         @PathVariable int mealId,
                                         @RequestBody MealUpdateRequest requestDto) {
        mealService.updateMeal(userId, mealId, requestDto);
        return ResponseEntity.ok("식단 수정 완료");
    }

    @DeleteMapping("/delete/{mealId}")
    public ResponseEntity<String> delete(@PathVariable int mealId) {
        mealService.deleteMeal(mealId);
        return ResponseEntity.ok("식단 삭제 완료");
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<MealResponse>> getByUserId(@PathVariable int userId) {
        return ResponseEntity.ok(mealService.getMealsByUserId(userId));
    }

    @GetMapping("/{mealId}")
    public ResponseEntity<MealResponse> getById(@PathVariable int mealId) {
        return ResponseEntity.ok(mealService.getMealById(mealId));
    }

}
