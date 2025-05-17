package com.ssafy.dangyo.report.domain.food.repository;

import com.ssafy.dangyo.report.domain.food.entity.Report;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ReportRepository extends JpaRepository<Report, Integer> {
    Optional<Report> findByUserIdAndCreatedAt(Integer userId, String createdAt);
}
