package com.sscai.vediq.academic.web;

import com.sscai.vediq.academic.application.ConceptService;
import com.sscai.vediq.academic.application.LessonService;
import org.springframework.web.bind.annotation.*;
import com.sscai.vediq.academic.web.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/concepts")
public class ConceptController {

    private final ConceptService conceptService;
    private final LessonService lessonService;

    public ConceptController(
            ConceptService conceptService,
            LessonService lessonService
    )
    {
        this.conceptService = conceptService;
        this.lessonService = lessonService;
    }

//    @GetMapping
//    public List<ConceptWithLessonResponse> getAllConcepts(
//            @RequestParam(defaultValue = "en") String language
//    ) {
//        return conceptCatalogService.getAllConcepts(language);
//    }

    @GetMapping("/{conceptId}")
    public ConceptResponse getConcept(
            @PathVariable Long conceptId
    ) {
        return conceptService.getConcept(conceptId);
    }

    @GetMapping("/{conceptId}/lesson")
    public LessonResponse getLesson(
            @PathVariable Long conceptId,
            @RequestParam(defaultValue = "en") String language
    ) {
        return lessonService.getLesson(conceptId, language);
    }
}