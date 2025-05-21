package com.ssafy.dangyo.meal.service;

import com.ssafy.dangyo.meal.dto.MealGoalRequest;
import com.ssafy.dangyo.meal.dto.MealGoalResponse;
import com.ssafy.dangyo.meal.dto.MealGoalUpdateRequest;
import com.ssafy.dangyo.meal.entity.MealGoal;
import com.ssafy.dangyo.meal.repository.MealGoalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
public class MealGoalService {

    private final MealGoalRepository mealGoalRepository;

    String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
    public MealGoalResponse save(Integer userId, MealGoalRequest request) {
        MealGoal goal = MealGoal.builder()
                .userId(userId)
                .standardWeight(request.getStandardWeight())
                .goalCalories(request.getGoalCalories())
                .goalCarbs(request.getGoalCarbs())
                .goalProtein(request.getGoalProtein())
                .goalFat(request.getGoalFat())
                .goalSugar(request.getGoalSugar())
                .createdAt(now)
                .build();

        mealGoalRepository.save(goal);

        return MealGoalResponse.builder()
                .standardWeight(goal.getStandardWeight())
                .goalCalories(goal.getGoalCalories())
                .goalCarbs(goal.getGoalCarbs())
                .goalProtein(goal.getGoalProtein())
                .goalFat(goal.getGoalFat())
                .goalSugar(goal.getGoalSugar())
                .build();
    }

    public MealGoalResponse getLatest(Integer userId) {
        MealGoal goal = mealGoalRepository.findTopByUserIdOrderByCreatedAtDesc(userId)
                .orElseThrow(() -> new RuntimeException("No meal goal found"));

        return MealGoalResponse.builder()
                .standardWeight(goal.getStandardWeight())
                .goalCalories(goal.getGoalCalories())
                .goalCarbs(goal.getGoalCarbs())
                .goalProtein(goal.getGoalProtein())
                .goalFat(goal.getGoalFat())
                .goalSugar(goal.getGoalSugar())
                .build();
    }

    public void update(Integer userId, MealGoalUpdateRequest req) {
        MealGoal goal = mealGoalRepository.findTopByUserIdOrderByCreatedAtDesc(userId)
                .orElseThrow(() -> new RuntimeException("No meal goal found"));

        goal.setGoalCalories(req.getGoalCalories());
        goal.setGoalCarbs(req.getGoalCarbs());
        goal.setGoalProtein(req.getGoalProtein());
        goal.setGoalFat(req.getGoalFat());
        goal.setGoalSugar(req.getGoalSugar());

        mealGoalRepository.save(goal);
    }


}
