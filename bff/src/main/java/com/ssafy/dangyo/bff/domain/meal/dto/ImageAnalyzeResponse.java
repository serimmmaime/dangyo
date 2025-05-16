package com.ssafy.dangyo.bff.domain.meal.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ImageAnalyzeResponse {
    private List<String> foodNames;
    private List<String> imageUrls;
    private List<String> base64Images;

}
