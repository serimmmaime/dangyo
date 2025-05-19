package com.ssafy.dangyo.meal.repository;

import com.ssafy.dangyo.meal.entity.Meal;
import com.ssafy.dangyo.meal.entity.MealImage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MealImageRepository extends JpaRepository<MealImage, Integer> {
    List<MealImage> findByMeal(Meal meal);
}
