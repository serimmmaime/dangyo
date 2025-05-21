package com.ssafy.glucose.config;


import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;

import org.springdoc.core.models.GroupedOpenApi;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI glucoseOpenAPI() {
        return new OpenAPI()
            .info(new Info()
                .title("혈당 서비스 API")
                .description("혈당 서비스 관련 Swagger 문서입니다.")
                .version("v1.0"));
    }

    @Bean
    public GroupedOpenApi glucoseApi() {
        return GroupedOpenApi.builder()
            .group("api/v1/glucose") // 이 group 이름은 게이트웨이에서 연결할 때 쓰임
            .pathsToMatch("/api/v1/glucose/**")
            .build();
    }
}

