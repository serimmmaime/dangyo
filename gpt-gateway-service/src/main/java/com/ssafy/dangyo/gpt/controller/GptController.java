package com.ssafy.dangyo.gpt.controller;

import com.ssafy.dangyo.gpt.dto.DailySummaryRequest;
import com.ssafy.dangyo.gpt.dto.GptNutritionRequest;
import com.ssafy.dangyo.gpt.service.GptService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;
import java.util.stream.Collectors;

@Tag(name = "GPT 이미지 인식 API")
@RestController
@RequestMapping("/api/v1/gpt")
@RequiredArgsConstructor
public class GptController {

    private final GptService gptService;

    @Operation(summary = "이미지 → 음식명 분석", description = "이미지를 업로드하면 GPT-4o가 음식명을 분석하여 반환합니다.")
    @PostMapping(value = "/analyze-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public String analyzeImage(@RequestPart List<MultipartFile> images) {
        for (MultipartFile image : images) {
            try {
                byte[] imageBytes = image.getBytes();
                String base64 = Base64.getEncoder().encodeToString(imageBytes);

                String result = gptService.analyzeImage(base64);
                if (result != null && !result.isBlank()) {
                    return result;
                }

            } catch (Exception e) {
                e.printStackTrace();
            }
        }
        return "";
    }

    @Operation(summary = "음식 영양성분 분석", description = "음식목록(이름과 양)을 받아 GPT-4o가 영양성분 정보를 분석하여 JSON Map으로 반환합니다.")
    @PostMapping(value = "/analyze-nutrition", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, Map<String, Object>>> analyzeNutrition(
            @RequestBody List<Map<String, Object>> foods
    ) {
        String prompt = foods.stream()
                .map(f -> "- " + f.get("name") + " " + f.get("amount") + "g")
                .collect(Collectors.joining("\n"));

        Map<String, Map<String, Object>> resultMap = gptService.analyzeNutrition(new GptNutritionRequest(prompt));
        return ResponseEntity.ok(resultMap);
    }

}







