package com.ssafy.dangyo.meal.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "meal_image")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MealImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "meal_image_id")
    private Integer mealImageId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "meal_id", nullable = false)
    private Meal meal;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "image_base64", length = 20000)
    private String imageBase64;
}
