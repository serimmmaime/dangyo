package com.ssafy.dangyo.gpt.service;

import com.ssafy.dangyo.gpt.dto.DailySummaryRequest;
import com.ssafy.dangyo.gpt.dto.GptResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DailySummaryService {

    private final WebClient gptWebClient;

    public String generateFeedback(DailySummaryRequest dto) {
        String prompt = buildPrompt(dto);

        GptResponse response = gptWebClient.post()
                .uri("/chat/completions")
                .bodyValue(Map.of(
                        "model", "gpt-4o",
                        "messages", List.of(
                                Map.of("role", "system", "content", "You are a professional nutritionist."),
                                Map.of("role", "user", "content", prompt)
                        ),
                        "temperature", 0.7
                ))
                .retrieve()
                .bodyToMono(GptResponse.class)
                .block();

        if (response == null || response.getChoices() == null || response.getChoices().isEmpty()) {
            throw new RuntimeException("GPT 응답이 비어 있습니다.");
        }

        return response.getChoices().get(0).getMessage().getContent().trim();
    }

    private String buildPrompt(DailySummaryRequest dto) {
        return String.format("""
Today is %s.
The user's age is %d and gender is %s.

Their daily nutritional intake is as follows:
- Carbohydrates: %.1f g
- Protein: %.1f g
- Fat: %.1f g
- Sugar: %.1f g

Based on this information, please summarize the user's overall daily nutrition performance in one or two short, natural sentences.
- Be friendly and helpful.
- Mention if anything is significantly lacking or excessive.
- The response must be in **Korean**.
""",
                dto.getDate(),
                dto.getAge(),
                dto.isGender() ? "male" : "female",
                dto.getCarbs(),
                dto.getProtein(),
                dto.getFat(),
                dto.getSugar()
        );
    }
}
