package com.ssafy.dangyo.gpt.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GptNutritionRequest {
    private String model;
    private List<Message> messages;

    public GptNutritionRequest(String joinedFoods) {
        this.model = "gpt-4o";
        this.messages = List.of(
                new Message("system", "You are a nutrition analysis assistant."),
                new Message("user",
                        """
                        Please analyze the following Korean food items based on the FatSecret database.
                        For each food, return exactly the following 7 nutritional values as numeric values:
                        calories (kcal), carbs (g), netCarbs (g), dietaryFiber (g), sugar (g), protein (g), and fat (g).
                        Use a **strict JSON format** with the original Korean food names as the top-level keys.
                        Do not include any text, explanation, markdown, or code block.
                        The output must contain all values for every food item listed.
                        Return a JSON object where each key is the **original food name only** (e.g., "삼겹살") without grams.
                        The amount (e.g., 150) must be included as a field in the value, not the key, without 'g'.
                        Food items:
                        """ + "\n" + joinedFoods
                )
        );
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class Message {
        private String role;
        private String content;
    }
}

