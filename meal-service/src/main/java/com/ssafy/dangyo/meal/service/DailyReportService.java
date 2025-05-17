package com.ssafy.dangyo.meal.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.dangyo.meal.dto.DailyReportResponse;
import com.ssafy.dangyo.meal.entity.Meal;
import com.ssafy.dangyo.meal.entity.MealGoal;
import com.ssafy.dangyo.meal.repository.MealGoalRepository;
import com.ssafy.dangyo.meal.repository.MealRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DailyReportService {

    private final MealRepository mealRepository;
    private final MealGoalRepository mealGoalRepository;
    private final ObjectMapper objectMapper;

    public DailyReportResponse getDailyMealSummary(Integer userId, String date) {
        // date 예시: "2025-05-17"
        List<Meal> meals = mealRepository.findAllByUserIdAndDate(userId, date);
        MealGoal goal = mealGoalRepository.findTopByUserIdOrderByCreatedAtDesc(userId)
                .orElseThrow(() -> new RuntimeException("식단 목표 정보 없음"));

        float totalCalories = 0, totalCarbs = 0, totalProtein = 0, totalFat = 0, totalSugar = 0;

        for (Meal meal : meals) {
            try {
                JsonNode foodList = objectMapper.readTree(meal.getMealItems());
                for (JsonNode food : foodList) {
                    totalCalories += (float) food.path("calories").asDouble();
                    totalCarbs += (float) food.path("carbs").asDouble();
                    totalProtein += (float) food.path("protein").asDouble();
                    totalFat += (float) food.path("fat").asDouble();
                    totalSugar += (float) food.path("sugar").asDouble();
                }
            } catch (Exception e) {
                throw new RuntimeException("meal_id = " + meal.getMealId() + " 파싱 오류", e);
            }
        }

        return DailyReportResponse.builder()
                .date(date)
                .calories(totalCalories)
                .carbs(totalCarbs)
                .protein(totalProtein)
                .fat(totalFat)
                .sugar(totalSugar)
                .goalCalories(goal.getGoalCalories())
                .goalCarbs(goal.getGoalCarbs())
                .goalProtein(goal.getGoalProtein())
                .goalFat(goal.getGoalFat())
                .goalSugar(goal.getGoalSugar())
                .build();
    }
}
