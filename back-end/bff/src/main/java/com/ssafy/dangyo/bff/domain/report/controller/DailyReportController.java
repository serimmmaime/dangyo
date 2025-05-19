package com.ssafy.dangyo.bff.domain.report.controller;

import com.ssafy.dangyo.bff.domain.report.dto.DailyReportResponse;
import com.ssafy.dangyo.bff.domain.report.service.DailyReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/reports")
@RequiredArgsConstructor
public class DailyReportController {

    private final DailyReportService dailyReportService;

    @GetMapping("/daily")
    public DailyReportResponse generateDailySummary(
            @RequestHeader("X-User-Id") String userIdHeader,
            @RequestParam String date
    ) {
        int userId = Integer.parseInt(userIdHeader);
        return dailyReportService.generateDailySummary(userId, date);
    }
}
