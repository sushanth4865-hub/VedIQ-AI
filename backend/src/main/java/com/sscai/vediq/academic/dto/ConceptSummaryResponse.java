package com.sscai.vediq.academic.dto;

public record ConceptSummaryResponse(
        Long id,
        Integer sequenceNumber,
        String title,
        String summary,
        Integer estimatedLearningMinutes,
        boolean available
) {
}
