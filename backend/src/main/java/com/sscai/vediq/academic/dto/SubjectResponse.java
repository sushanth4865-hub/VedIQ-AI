package com.sscai.vediq.academic.dto;

public record SubjectResponse(
        Long id,
        String code,
        String name,
        String category,
        String description,
        boolean available
) {
}