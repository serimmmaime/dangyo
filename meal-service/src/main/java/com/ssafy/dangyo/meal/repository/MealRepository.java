package com.ssafy.dangyo.meal.repository;

import com.ssafy.dangyo.meal.entity.Meal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface MealRepository extends JpaRepository<Meal, Integer> {
    List<Meal> findByUserId(int userId);
    @Query("SELECT m FROM Meal m WHERE m.userId = :userId AND m.mealTime LIKE CONCAT(:date, '%')")
    List<Meal> findAllByUserIdAndDate(@Param("userId") int userId, @Param("date") String date);

    @Query("SELECT m FROM Meal m WHERE m.userId = :userId AND m.mealTime LIKE CONCAT(:datePrefix, '%') AND " +
            "(m.mealIndex = :mealIndex OR (:mealIndex = 4 AND m.mealIndex >= 4))")
    List<Meal> findMealsByIndexAndDate(
            @Param("userId") Integer userId,
            @Param("datePrefix") String datePrefix, // "yyyy-MM-dd"
            @Param("mealIndex") Integer mealIndex
    );


}
