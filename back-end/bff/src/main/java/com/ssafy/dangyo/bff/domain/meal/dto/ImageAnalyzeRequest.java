package com.ssafy.dangyo.bff.domain.meal.dto;

import lombok.Data;

import java.util.List;


@Data
public class ImageAnalyzeRequest {
    private List<String> base64Images;
}
