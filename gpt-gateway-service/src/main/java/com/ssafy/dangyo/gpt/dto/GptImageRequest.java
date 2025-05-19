package com.ssafy.dangyo.gpt.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
public class GptImageRequest {
    private String model = "gpt-4o";
    private List<Message> messages;

    public GptImageRequest(String base64Image) {
        this.model = "gpt-4o";
        this.messages = List.of(
                new Message("system", "You are a food analysis assistant."),
                new Message("user", "Please tell me the name of the food in the picture in Korean. However, in the case of the product (processed product), please let me know the name of the processed product. If there are multiple foods, please tell me in one line, separated by commas."),
                new Message("user", List.of(new ImageContent(base64Image)))
        );
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class Message {
        private String role;
        private Object content;  // String 또는 List<ImageContent>
    }

    @Data
    public static class ImageContent {
        private String type = "image_url";
        private ImageUrl image_url;

        public ImageContent(String base64) {
            this.image_url = new ImageUrl("data:image/jpeg;base64," + base64);
        }

        @Data
        @AllArgsConstructor
        public static class ImageUrl {
            private String url;
        }
    }
}
