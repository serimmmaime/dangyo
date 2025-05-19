package com.ssafy.dangyo.bff.domain.meal.controller;

import com.ssafy.dangyo.bff.domain.meal.dto.MealGoalRequest;
import com.ssafy.dangyo.bff.domain.meal.dto.MealGoalResponse;
import com.ssafy.dangyo.bff.domain.meal.dto.MealGoalUpdateRequest;
import com.ssafy.dangyo.bff.domain.meal.service.MealGoalService;
import com.ssafy.dangyo.bff.domain.user.dto.UserInfoResponse;
import com.ssafy.dangyo.bff.domain.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/meal-goal")
@RequiredArgsConstructor
public class MealGoalController {

    private final UserService userService;
    private final MealGoalService mealGoalService;

    @PostMapping("/set")
    public MealGoalResponse setMealGoal(@RequestHeader("X-User-Id") String userIdHeader) {
        Integer userId = Integer.parseInt(userIdHeader);
        UserInfoResponse userInfo = userService.getUserInfo(userId);
        return mealGoalService.setMealGoal(userId, userInfo);
    }

    @PutMapping("/update")
    public void updateMealGoal(@RequestHeader("X-User-Id") String userIdHeader,
                               @RequestBody MealGoalUpdateRequest request) {
        Integer userId = Integer.parseInt(userIdHeader);
        mealGoalService.updateMealGoal(userId, request);
    }
}
