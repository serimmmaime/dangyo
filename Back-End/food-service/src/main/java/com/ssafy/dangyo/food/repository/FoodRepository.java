package com.ssafy.dangyo.food.repository;

import com.ssafy.dangyo.food.entity.Food;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FoodRepository extends JpaRepository<Food, Integer> {
}
