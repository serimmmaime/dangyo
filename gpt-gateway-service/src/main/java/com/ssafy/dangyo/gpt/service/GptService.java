package com.ssafy.dangyo.gpt.service;

import com.ssafy.dangyo.gpt.dto.DailySummaryRequest;
import com.ssafy.dangyo.gpt.dto.GptImageRequest;
import com.ssafy.dangyo.gpt.dto.GptNutritionRequest;
import com.ssafy.dangyo.gpt.dto.GptResponse;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class GptService {

    private final WebClient gptWebClient;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public String analyzeImage(String base64Image) {
        if (base64Image == null || base64Image.length() < 30) {
            return "[]";
        }

        GptImageRequest request = new GptImageRequest(base64Image);

        GptResponse response = gptWebClient.post()
                .uri("/chat/completions")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(GptResponse.class)
                .block();

        if (response == null || response.getChoices() == null || response.getChoices().isEmpty()) {
            return "[]";
        }

        return response.getChoices().get(0).getMessage().getContent();
    }

    public Map<String, Map<String, Object>> analyzeNutrition(GptNutritionRequest request) {
        GptResponse response = gptWebClient.post()
                .uri("/chat/completions")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(GptResponse.class)
                .block();

        if (response == null || response.getChoices() == null || response.getChoices().isEmpty()) {
            throw new RuntimeException("GPT response is empty.");
        }

        String rawJson = response.getChoices().get(0).getMessage().getContent();
        String cleaned = rawJson.replaceAll("(?s)^```(json)?\\s*", "").replaceAll("```\\s*$", "").trim();

        if (!cleaned.startsWith("{") || !cleaned.endsWith("}")) {
            throw new RuntimeException("GPT response is not a valid JSON format:\n" + cleaned);
        }

        try {
            return objectMapper.readValue(cleaned, new TypeReference<>() {});
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse GPT response", e);
        }
    }



}

