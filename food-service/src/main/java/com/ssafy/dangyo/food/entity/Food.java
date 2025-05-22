package com.ssafy.dangyo.food.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "food")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Food {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "food_id")
    private Integer foodId;

    @Column(name = "food_name", nullable = false, length = 100)
    private String foodName;

    @Column(name = "carbs")
    private Float carbs;

    @Column(name = "net_carbs")
    private Float netCarbs;

    @Column(name = "dietary_fiber")
    private Float dietaryFiber;

    @Column(name = "sugar")
    private Float sugar;

    @Column(name = "protein")
    private Float protein;

    @Column(name = "fat")
    private Float fat;

    @Column(name = "calories")
    private Float calories;

    @Column(name = "amount")
    private Float amount; // 1인분, 0.5인분 등
}
