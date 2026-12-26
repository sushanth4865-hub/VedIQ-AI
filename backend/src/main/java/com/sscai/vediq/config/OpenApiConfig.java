package com.sscai.vediq.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI vediqOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("VedIQ AI API")
                        .version("1.0")
                        .description(
                                "REST APIs for the VedIQ AI learning platform"
                        ));
    }
}