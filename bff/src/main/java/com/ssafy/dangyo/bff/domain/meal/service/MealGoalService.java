package com.ssafy.dangyo.bff.domain.meal.service;

import com.ssafy.dangyo.bff.domain.meal.dto.MealGoalRequest;
import com.ssafy.dangyo.bff.domain.meal.dto.MealGoalResponse;
import com.ssafy.dangyo.bff.domain.meal.dto.MealGoalUpdateRequest;
import com.ssafy.dangyo.bff.domain.user.dto.UserInfoResponse;
import com.ssafy.dangyo.bff.global.util.UserGoalUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class MealGoalService {

    private final WebClient mealWebClient;

    public MealGoalResponse setMealGoal(Integer userId, UserInfoResponse userInfo) {
        float stdWeight = UserGoalUtil.calculateStandardWeight(userInfo.getHeight(), userInfo.getGender());
        float goalCalories = stdWeight * 30;
        float carbs   = (goalCalories * 0.5f) / 4f;
        float protein = (goalCalories * 0.3f) / 4f;
        float fat     = (goalCalories * 0.2f) / 9f;
        float sugar   = (goalCalories * 0.1f) / 4f;

        MealGoalRequest request = new MealGoalRequest();
        request.setCreatedAt(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")));
        request.setStandardWeight(stdWeight);
        request.setGoalCalories(goalCalories);
        request.setGoalCarbs(carbs);
        request.setGoalProtein(protein);
        request.setGoalFat(fat);
        request.setGoalSugar(sugar);

        return mealWebClient.post()
                .uri("/meal-goal/set")
                .header("X-User-Id", String.valueOf(userId))
                .bodyValue(request)
                .retrieve()
                .bodyToMono(MealGoalResponse.class)
                .block();
    }

    public void updateMealGoal(Integer userId, MealGoalUpdateRequest req) {
        float calories = req.getGoalCarbs() * 4f
                + req.getGoalProtein() * 4f
                + req.getGoalFat() * 9f;
        req.setGoalCalories(calories);
        req.setCreatedAt(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));

        mealWebClient.put()
                .uri("/meal-goal/update")
                .header("X-User-Id", String.valueOf(userId))
                .bodyValue(req)
                .retrieve()
                .toBodilessEntity()
                .block();
    }


}
