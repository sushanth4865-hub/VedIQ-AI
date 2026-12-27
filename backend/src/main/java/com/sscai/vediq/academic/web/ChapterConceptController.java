package com.sscai.vediq.academic.web;

import com.sscai.vediq.academic.application.ConceptService;
import com.sscai.vediq.academic.dto.ConceptSummaryResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/chapters")
public class ChapterConceptController {

    private final ConceptService conceptService;

    public ChapterConceptController(ConceptService conceptService) {
        this.conceptService = conceptService;
    }

    @GetMapping("/{chapterId}/concepts")
    public List<ConceptSummaryResponse> getConcepts(@PathVariable Long chapterId) {
        return conceptService.getConceptsByChapter(chapterId);
    }
}
