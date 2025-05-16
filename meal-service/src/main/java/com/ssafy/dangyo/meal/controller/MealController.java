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
@RequestMapping("/meals")
@RequiredArgsConstructor
public class MealController {

    private final MealService mealService;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody MealRegisterRequest requestDto) {
        log.info("식단 등록 요청 들어옴: {}", requestDto);
        mealService.registerMeal(requestDto);
        return ResponseEntity.ok("식단 등록 완료");
    }

    @PutMapping("/update/{mealId}")
    public ResponseEntity<String> update(@PathVariable int mealId, @RequestBody MealUpdateRequest requestDto) {
        mealService.updateMeal(mealId, requestDto);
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
