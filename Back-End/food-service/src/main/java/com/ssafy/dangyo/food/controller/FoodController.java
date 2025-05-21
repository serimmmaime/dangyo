package com.ssafy.dangyo.food.controller;

import com.ssafy.dangyo.food.dto.FoodRegisterRequest;
import com.ssafy.dangyo.food.service.FoodService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/foods")
@RequiredArgsConstructor
public class FoodController {

    private final FoodService foodService;

    @PostMapping("/register")
    public ResponseEntity<String> registerFoods(@RequestBody List<FoodRegisterRequest> requestList) {
        foodService.registerFoods(requestList);
        return ResponseEntity.ok("음식 등록 완료");
    }
}
