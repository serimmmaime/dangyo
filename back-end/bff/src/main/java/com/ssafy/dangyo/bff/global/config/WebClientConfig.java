package com.ssafy.dangyo.bff.global.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class WebClientConfig {

    @Value("${services.user}")
    private String userUrl;

    @Value("${services.glucose}")
    private String glucoseUrl;

    @Value("${services.food}")
    private String foodUrl;

    @Value("${services.meal}")
    private String mealUrl;

    @Value("${services.nutrition}")
    private String nutritionUrl;

    @Value("${services.gpt}")
    private String gptUrl;

    @Value("${services.report}")
    private String reportUrl;

    @Value("${services.challenge}")
    private String challengeUrl;

    @Value("${services.test}")
    private String testUrl;

    @Bean
    public WebClient authUserWebClient(WebClient.Builder builder) {
        return builder.baseUrl(userUrl).build();
    }

    @Bean
    public WebClient glucoseWebClient(WebClient.Builder builder) {
        return builder.baseUrl(glucoseUrl).build();
    }

    @Bean
    public WebClient foodWebClient(WebClient.Builder builder) {
        return builder.baseUrl(foodUrl).build();
    }

    @Bean
    public WebClient mealWebClient(WebClient.Builder builder) {
        return builder.baseUrl(mealUrl).build();
    }

    @Bean
    public WebClient nutritionWebClient(WebClient.Builder builder) {
        return builder.baseUrl(nutritionUrl).build();
    }

    @Bean
    public WebClient gptWebClient(WebClient.Builder builder) {
        return builder.baseUrl(gptUrl).build();
    }

    @Bean
    public WebClient reportWebClient(WebClient.Builder builder) {
        return builder.baseUrl(reportUrl).build();
    }

    @Bean
    public WebClient challengeWebClient(WebClient.Builder builder) {
        return builder.baseUrl(challengeUrl).build();
    }

    @Bean
    public WebClient testWebClient(WebClient.Builder builder) {
        return builder.baseUrl(testUrl).build();
    }

}
