package com.certsense.debug.dto;

import jakarta.validation.constraints.NotBlank;

public record DebugRequest(
        @NotBlank String domain,
        @NotBlank String errorMessage
) {
}

