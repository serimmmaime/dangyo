package com.ssafy.dangyo.meal.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "meal")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Meal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "meal_id")
    private Integer mealId;

    @Column(name = "user_id", nullable = false)
    private Integer userId;

    @Column(name = "meal_time", nullable = false, length = 19)
    private String mealTime;

    @Column(name = "meal_index", nullable = false)
    private Integer mealIndex;  // 1: 아침, 2: 점심, 3: 저녁, 4+: 간식

    @Column(name = "created_at", length = 19)
    private String createdAt;

    @Column(name = "memo", length = 100)
    private String memo;

    @Column(name = "meal_items", length = 3000)
    private String mealItems; // 음식 목록 및 영양 정보 (JSON)

    @Column(name = "base64_images", columnDefinition = "LONGTEXT")
    private String base64Images;

    @Column(name = "image_urls", columnDefinition = "TEXT")
    private String imageUrls;
}

