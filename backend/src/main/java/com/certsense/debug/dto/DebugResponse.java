package com.certsense.debug.dto;

public record DebugResponse(
        String rootCause,
        String impact,
        String recommendedFix,
        double confidenceScore
) {
}

