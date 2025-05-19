package com.ssafy.dangyo.meal.controller;

import com.ssafy.dangyo.meal.dto.DailyReportResponse;
import com.ssafy.dangyo.meal.service.DailyReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/meals")
@RequiredArgsConstructor
public class DailyReportController {

    private final DailyReportService dailyReportService;

    @GetMapping("/daily")
    public DailyReportResponse getDailyMealSummary(
            @RequestParam Integer userId,
            @RequestParam String date
    ) {
        return dailyReportService.getDailyMealSummary(userId, date);
    }
}
