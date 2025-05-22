package com.ssafy.dangyo.bff.domain.meal.controller;

import com.ssafy.dangyo.bff.domain.meal.dto.*;
import com.ssafy.dangyo.bff.domain.meal.service.MealService;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;


@Tag(name = "식단 등록 API", description = "수기 및 이미지 기반 식단 등록 기능")
@RestController
@RequestMapping("/api/v1/meals")
@RequiredArgsConstructor
public class MealController {

    private final MealService mealService;

    // 이미지 기반 음식명 추출
    @PostMapping(value = "/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "이미지 기반 음식명 분석 (MultiPart)", description = "여러 장의 이미지를 받아 GPT로 음식명을 분석합니다.")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "이미지 분석 성공"),
            @ApiResponse(responseCode = "400", description = "이미지 분석 요청 오류"),
    })
    public ResponseEntity<ImageAnalyzeResponse> analyzeImage(
            @RequestHeader("X-User-Id") String userId,
            @RequestPart MultipartFile[] images) {
        ImageAnalyzeResponse response = mealService.analyzeImage(userId, images);
        return ResponseEntity.ok(response);
    }

    // 이미지 기반 최종 식단 등록
    @Operation(summary = "이미지 기반 최종 식단 등록")
    @PostMapping("/image/register")
    public ResponseEntity<MealRegisterResponse> registerImage(
            @RequestHeader("X-User-Id") String userIdHeader,
            @RequestBody ImageRegisterRequest request) {
        MealRegisterResponse response = mealService.registerImage(userIdHeader, request);
        return ResponseEntity.ok(response);
    }

    // 수기 입력 기반 식단 등록
    @Operation(summary = "수기 입력 기반 식단 등록")
    @PostMapping("/manual")
    public ResponseEntity<MealRegisterResponse> registerManual(
            @RequestHeader("X-User-Id") String userIdHeader,
            @RequestBody ManualRegisterRequest request) {
        MealRegisterResponse response = mealService.registerManual(userIdHeader, request);
        return ResponseEntity.ok(response);
    }
}