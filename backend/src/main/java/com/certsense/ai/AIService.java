package com.certsense.ai;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

/**
 * Calls OpenAI to analyze SSL and certificate errors and returns a structured response.
 */
@Service
public class AIService {

    private static final String OPENAI_URL = "https://api.openai.com/v1/chat/completions";

    private final WebClient webClient;
    private final ObjectMapper objectMapper;
    private final String model;

    public AIService(
            @Value("${openai.api.key:}") String apiKey,
            @Value("${openai.model:gpt-4.1-mini}") String model,
            ObjectMapper objectMapper
    ) {
        this.model = model;
        this.objectMapper = objectMapper;
        this.webClient = WebClient.builder()
                .baseUrl(OPENAI_URL)
                .defaultHeader(HttpHeaders.AUTHORIZATION, apiKey.isBlank() ? "" : "Bearer " + apiKey)
                .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                .build();
    }

    public record DebugAnalysis(
            @JsonProperty("rootCause") String rootCause,
            @JsonProperty("impact") String impact,
            @JsonProperty("recommendedFix") String recommendedFix,
            @JsonProperty("estimatedTimeToFix") String estimatedTimeToFix
    ) {
    }

    private record ResponseFormat(String type) {
    }

    private record OpenAiMessage(String role, String content) {
    }

    private record OpenAiRequest(
            String model,
            OpenAiMessage[] messages,
            @JsonProperty("response_format") ResponseFormat responseFormat
    ) {
    }

    private record OpenAiChoice(OpenAiMessage message) {
    }

    private record OpenAiResponse(OpenAiChoice[] choices) {
    }

    private static final String SYSTEM_PROMPT =
            "You are an expert SSL and certificate debugger. "
                    + "You must always respond with a single JSON object ONLY, "
                    + "with fields: rootCause (string), impact (string), "
                    + "recommendedFix (string), estimatedTimeToFix (string). "
                    + "Do not include any extra keys or text.";

    private static String buildUserPrompt(String domain, String error) {
        return """
                You are an expert SSL and certificate debugger.
                Analyze this error:
                Domain: %s
                Error: %s
                Explain:
                1. Root cause
                2. Business impact
                3. Recommended fix
                4. Estimated time to fix
                """.formatted(domain, error);
    }

    public DebugAnalysis analyzeError(String domain, String errorMessage) {
        if (webClient == null) {
            throw new IllegalStateException("OpenAI client is not configured");
        }

        String userPrompt = buildUserPrompt(domain, errorMessage);

        OpenAiRequest requestBody = new OpenAiRequest(
                model,
                new OpenAiMessage[]{
                        new OpenAiMessage("system", SYSTEM_PROMPT),
                        new OpenAiMessage("user", userPrompt)
                },
                new ResponseFormat("json_object")
        );

        String rawJson = webClient
                .post()
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(OpenAiResponse.class)
                .map(resp -> {
                    if (resp.choices() == null || resp.choices().length == 0) {
                        throw new IllegalStateException("OpenAI returned no choices");
                    }
                    return resp.choices()[0].message().content();
                })
                .block();

        if (rawJson == null || rawJson.isBlank()) {
            throw new IllegalStateException("OpenAI returned empty content");
        }

        try {
            return objectMapper.readValue(rawJson, DebugAnalysis.class);
        } catch (Exception e) {
            throw new IllegalStateException("Failed to parse OpenAI JSON content: " + rawJson, e);
        }
    }
}

