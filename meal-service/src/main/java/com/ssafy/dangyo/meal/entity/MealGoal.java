package com.ssafy.dangyo.meal.entity;

import jakarta.persistence.Entity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import jakarta.persistence.*;

@Entity
@Table(name = "meal_goal")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MealGoal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "meal_goal_id")
    private Integer id;

    @Column(name = "user_id", nullable = false)
    private Integer userId;

    @Column(name = "standard_weight", nullable = false)
    private Float standardWeight;

    @Column(name = "goal_calories", nullable = false)
    private Float goalCalories;

    @Column(name = "goal_carbs", nullable = false)
    private Float goalCarbs;

    @Column(name = "goal_protein", nullable = false)
    private Float goalProtein;

    @Column(name = "goal_fat", nullable = false)
    private Float goalFat;

    @Column(name = "goal_sugar", nullable = false)
    private Float goalSugar;

    @Column(name = "created_at", nullable = false, length = 20)
    private String createdAt;
}
