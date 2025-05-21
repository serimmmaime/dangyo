package com.ssafy.dangyo.report.domain.food.controller;

import com.ssafy.dangyo.report.domain.food.dto.DailyReportRegisterRequest;
import com.ssafy.dangyo.report.domain.food.dto.DailyReportResponse;
import com.ssafy.dangyo.report.domain.food.service.DailyReportService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/reports")
@RequiredArgsConstructor
public class DailyReportController {

    private final DailyReportService dailyReportService;
    @PostMapping("/register")
    @Operation(summary = "하루 식단 보고 등록", description = "분석된 식단 결과와 GPT 피드백을 report DB에 저장합니다.")
    public ResponseEntity<Void> register(@RequestHeader("X-User-Id") String userIdHeader,
                                         @RequestBody DailyReportRegisterRequest request) {
        Integer userId = Integer.parseInt(userIdHeader);
        dailyReportService.register(userId, request);
        return ResponseEntity.noContent().build();
    }
}