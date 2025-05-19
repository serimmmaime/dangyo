package com.ssafy.dangyo.report.domain.food.service;

import com.ssafy.dangyo.report.domain.food.dto.DailyReportRegisterRequest;
import com.ssafy.dangyo.report.domain.food.dto.DailyReportResponse;
import com.ssafy.dangyo.report.domain.food.entity.Report;
import com.ssafy.dangyo.report.domain.food.repository.ReportRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
public class DailyReportService {

    private final ReportRepository reportRepository;

    public void register(Integer userId, DailyReportRegisterRequest req) {
        Report report = new Report();
        report.setUserId(userId);
        report.setCreatedAt(req.getCreatedAt());

        report.setCarbs(req.getCarbs());
        report.setProtein(req.getProtein());
        report.setFat(req.getFat());
        report.setSugar(req.getSugar());

        report.setGoalCarbs(req.getGoalCarbs());
        report.setGoalProtein(req.getGoalProtein());
        report.setGoalFat(req.getGoalFat());
        report.setGoalSugar(req.getGoalSugar());

        report.setRateCarbs(calcRate(req.getCarbs(), req.getGoalCarbs()));
        report.setRateProtein(calcRate(req.getProtein(), req.getGoalProtein()));
        report.setRateFat(calcRate(req.getFat(), req.getGoalFat()));
        report.setRateSugar(calcRate(req.getSugar(), req.getGoalSugar()));

        report.setSummary(req.getSummary());

        reportRepository.save(report);
    }

    private float calcRate(Float actual, Float goal) {
        if (actual == null || goal == null || goal == 0f) return 0f;
        return (actual / goal) * 100f;
    }
}