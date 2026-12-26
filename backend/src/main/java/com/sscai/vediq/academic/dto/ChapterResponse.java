package com.sscai.vediq.academic.dto;

public record ChapterResponse(
        Long id,
        Integer chapterNumber,
        String title,
        String description
) {
}
