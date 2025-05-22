package com.ssafy.dangyo.bff.domain.report.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DailyReportResponse {
    private String summary;
    private float carbs;
    private float protein;
    private float fat;
    private float sugar;
    private String date;
}
