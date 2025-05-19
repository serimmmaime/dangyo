package com.ssafy.dangyo.food.service;

import com.ssafy.dangyo.food.dto.FoodRegisterRequest;
import com.ssafy.dangyo.food.entity.Food;
import com.ssafy.dangyo.food.repository.FoodRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FoodService {

    private final FoodRepository foodRepository;

    public void registerFoods(List<FoodRegisterRequest> requestList) {
        List<Food> entities = requestList.stream()
                .map(dto -> Food.builder()
                        .foodName(dto.getFoodName())
                        .amount(dto.getAmount())
                        .calories(dto.getCalories())
                        .carbs(dto.getCarbs())
                        .netCarbs(dto.getNetCarbs())
                        .dietaryFiber(dto.getDietaryFiber())
                        .sugar(dto.getSugar())
                        .protein(dto.getProtein())
                        .fat(dto.getFat())
                        .build())
                .toList();

        foodRepository.saveAll(entities);
    }
}
