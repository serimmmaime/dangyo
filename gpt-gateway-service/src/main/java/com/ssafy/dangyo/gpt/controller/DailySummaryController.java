package com.ssafy.dangyo.gpt.controller;

import com.ssafy.dangyo.gpt.dto.DailySummaryRequest;
import com.ssafy.dangyo.gpt.service.DailySummaryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/gpt")
@RequiredArgsConstructor
public class DailySummaryController {

    private final DailySummaryService dailySummaryService;

    @PostMapping("/daily-summary")
    public String generateSummary(@RequestBody DailySummaryRequest request) {
        return dailySummaryService.generateFeedback(request);
    }
}
