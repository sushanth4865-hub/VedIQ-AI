package com.sscai.vediq.academic.web;

import com.sscai.vediq.academic.application.ChapterService;
import com.sscai.vediq.academic.dto.ChapterResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/subjects")
public class ChapterController {

    private final ChapterService chapterService;

    public ChapterController(ChapterService chapterService) {
        this.chapterService = chapterService;
    }

    @GetMapping("/{subjectId}/chapters")
    public List<ChapterResponse> getChapters(@PathVariable Long subjectId) {
        return chapterService.getChaptersBySubject(subjectId);
    }
}
