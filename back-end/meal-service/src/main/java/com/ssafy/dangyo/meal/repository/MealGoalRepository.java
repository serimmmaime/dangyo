package com.ssafy.dangyo.meal.repository;

import com.ssafy.dangyo.meal.entity.MealGoal;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface MealGoalRepository extends JpaRepository<MealGoal, Integer> {
    Optional<MealGoal> findTopByUserIdOrderByCreatedAtDesc(Integer userId);
}
