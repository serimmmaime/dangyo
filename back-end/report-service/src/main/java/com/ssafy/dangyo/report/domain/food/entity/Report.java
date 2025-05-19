package com.ssafy.dangyo.report.domain.food.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "report")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "report_id")
    private Integer reportId;

    @Column(name = "user_id", nullable = false)
    private Integer userId;

    @Column(name = "date", length = 10, nullable = false)
    private String date;

    @Column(name = "carbs", nullable = false)
    private float carbs;

    @Column(name = "protein", nullable = false)
    private float protein;

    @Column(name = "fat", nullable = false)
    private float fat;

    @Column(name = "sugar", nullable = false)
    private float sugar;

    private Float goalCarbs;
    private Float goalProtein;
    private Float goalFat;
    private Float goalSugar;

    private Float rateCarbs;
    private Float rateProtein;
    private Float rateFat;
    private Float rateSugar;

    @Column(name = "summary", columnDefinition = "TEXT", nullable = false)
    private String summary;

    @Column(name = "created_at", length = 19, nullable = false)
    private String createdAt;
}