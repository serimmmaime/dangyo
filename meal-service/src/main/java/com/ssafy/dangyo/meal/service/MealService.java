package com.ssafy.dangyo.meal.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.dangyo.meal.dto.DailyReportRequest;
import com.ssafy.dangyo.meal.dto.MealRegisterRequest;
import com.ssafy.dangyo.meal.dto.MealResponse;
import com.ssafy.dangyo.meal.dto.MealUpdateRequest;
import com.ssafy.dangyo.meal.entity.Meal;
import com.ssafy.dangyo.meal.entity.MealImage;
import com.ssafy.dangyo.meal.repository.MealRepository;
import com.ssafy.dangyo.meal.repository.MealImageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class MealService {

    private final MealRepository mealRepository;
    private final MealImageRepository mealImageRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public void registerMeal(MealRegisterRequest dto) {
        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm"));

        try {
            String mealItemsJson = objectMapper.writeValueAsString(dto.getFoods());

            // 1. 식단 저장
            Meal meal = Meal.builder()
                    .userId(dto.getUserId())
                    .mealTime(dto.getMealTime())
                    .mealIndex(dto.getMealIndex())
                    .memo(dto.getMemo())
                    .createdAt(now)
                    .mealItems(mealItemsJson)
                    .build();

            Meal savedMeal = mealRepository.save(meal);
            log.info("meal 저장 완료: id = {}", savedMeal.getMealId());



            // 2. base64 이미지 저장
            if (dto.getBase64Images() != null && !dto.getBase64Images().isEmpty()) {
                List<MealImage> base64Images = dto.getBase64Images().stream()
                        .map(base64 -> MealImage.builder()
                                .meal(savedMeal)
                                .imageBase64(base64)
                                .build())
                        .toList();
                mealImageRepository.saveAll(base64Images);
                log.info("base64 image 수: {}", dto.getBase64Images() == null ? "null" : dto.getBase64Images().size());
            }

            if (dto.getImageUrls() != null && !dto.getImageUrls().isEmpty()) {
                List<MealImage> urlImages = dto.getImageUrls().stream()
                        .map(url -> MealImage.builder()
                                .meal(savedMeal)
                                .imageUrl(url)
                                .build())
                        .toList();
                mealImageRepository.saveAll(urlImages);
                log.info("url image 수: {}", urlImages.size());
            }

        } catch (JsonProcessingException e) {
            throw new RuntimeException("식단 JSON 변환 오류", e);
        }
    }


    public void updateMeal(int mealId, MealUpdateRequest dto) {
        Meal meal = mealRepository.findById(mealId)
                .orElseThrow(() -> new IllegalArgumentException("식단 없음: " + mealId));

        try {
            String mealItemsJson = objectMapper.writeValueAsString(dto.getFoods());

            meal.setUserId(dto.getUserId());
            meal.setMealTime(dto.getMealTime());
            meal.setMealIndex(dto.getMealIndex());
            meal.setMemo(dto.getMemo());
            meal.setMealItems(mealItemsJson);

            mealRepository.save(meal);

        } catch (JsonProcessingException e) {
            throw new RuntimeException("식단 JSON 변환 오류", e);
        }
    }

    public void deleteMeal(int mealId) {
        if (!mealRepository.existsById(mealId)) {
            throw new IllegalArgumentException("삭제할 식단 없음: " + mealId);
        }
        mealRepository.deleteById(mealId);
    }


    // 단건 조회
    public MealResponse getMealById(int mealId) {
        Meal meal = mealRepository.findById(mealId)
                .orElseThrow(() -> new IllegalArgumentException("식단 없음: " + mealId));
        return mapToDto(meal);
    }

    // 사용자 전체 식단 조회
    public List<MealResponse> getMealsByUserId(int userId) {
        return mealRepository.findByUserId(userId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    // 내부 변환 메서드
    private MealResponse mapToDto(Meal meal) {
        MealResponse dto = new MealResponse();
        dto.setMealId(meal.getMealId());
        dto.setUserId(meal.getUserId());
        dto.setMealTime(meal.getMealTime());
        dto.setMealIndex(meal.getMealIndex());
        dto.setCreatedAt(meal.getCreatedAt());
        dto.setMemo(meal.getMemo());

        try {
            List<MealResponse.MealFoodDto> foods = objectMapper.readValue(
                    meal.getMealItems(),
                    new TypeReference<>() {}
            );
            dto.setFoods(foods);
        } catch (JsonProcessingException e) {
            throw new RuntimeException("meal_items JSON 파싱 오류", e);
        }

        // 이미지 URL 리스트
        List<MealImage> images = mealImageRepository.findByMeal(meal);
        List<String> imageUrls = images.stream()
                .map(MealImage::getImageUrl)
                .filter(url -> url != null)
                .toList();
        dto.setImageUrls(imageUrls);

        // base64 이미지 리스트
        List<String> base64Images = images.stream()
                .map(MealImage::getImageBase64)
                .filter(base64 -> base64 != null)
                .toList();
        dto.setBase64Images(base64Images);

        return dto;
    }

    public DailyReportRequest getDailyReport(int userId, String date) {
        List<Meal> meals = mealRepository.findAllByUserIdAndDate(userId, date);

        float totalCarbs = 0f, totalProtein = 0f, totalFat = 0f, totalSugar = 0f;

        for (Meal meal : meals) {
            try {
                List<Map<String, Object>> items = objectMapper.readValue(
                        meal.getMealItems(), new TypeReference<>() {}
                );

                for (Map<String, Object> item : items) {
                    totalCarbs += ((Number)item.getOrDefault("carbs", 0)).floatValue();
                    totalProtein += ((Number)item.getOrDefault("protein", 0)).floatValue();
                    totalFat += ((Number)item.getOrDefault("fat", 0)).floatValue();
                    totalSugar += ((Number)item.getOrDefault("sugar", 0)).floatValue();
                }
            } catch (Exception e) {
                throw new RuntimeException("식단 JSON 파싱 실패: " + e.getMessage());
            }
        }

        DailyReportRequest dto = new DailyReportRequest();
        dto.setCarbs(totalCarbs);
        dto.setProtein(totalProtein);
        dto.setFat(totalFat);
        dto.setSugar(totalSugar);
        dto.setDate(date);
        return dto;
    }

    public List<MealResponse> getMealsByIndex(Integer userId, String datePrefix, Integer mealIndex) {
        List<Meal> meals = mealRepository.findMealsByIndexAndDate(userId, datePrefix, mealIndex);
        return meals.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    private MealResponse convertToResponse(Meal meal) {
        List<MealResponse.MealFoodDto> foods = null;
        try {
            foods = objectMapper.readValue(
                    meal.getMealItems(),
                    objectMapper.getTypeFactory().constructCollectionType(List.class, MealResponse.MealFoodDto.class)
            );
        } catch (Exception e) {
            throw new RuntimeException("mealItems 파싱 실패", e);
        }

        List<MealImage> images = mealImageRepository.findByMeal(meal);

        List<String> imageUrls = images.stream()
                .map(MealImage::getImageUrl)
                .filter(url -> url != null)
                .toList();

        List<String> base64Images = images.stream()
                .map(MealImage::getImageBase64)
                .filter(base64 -> base64 != null)
                .toList();

        return MealResponse.builder()
                .mealId(meal.getMealId())
                .userId(meal.getUserId())
                .mealIndex(meal.getMealIndex())
                .mealTime(meal.getMealTime())
                .createdAt(meal.getCreatedAt())
                .memo(meal.getMemo())
                .foods(foods)
                .imageUrls(imageUrls)
                .base64Images(base64Images)
                .build();
    }
}
