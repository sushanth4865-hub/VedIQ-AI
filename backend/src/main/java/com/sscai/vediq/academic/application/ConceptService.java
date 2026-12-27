package com.sscai.vediq.academic.application;

import com.sscai.vediq.academic.domain.Concept;
import com.sscai.vediq.academic.dto.ConceptSummaryResponse;
import com.sscai.vediq.academic.repository.ChapterRepository;
import com.sscai.vediq.academic.repository.ConceptRepository;
import com.sscai.vediq.academic.web.ConceptResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ConceptService {

    private final ConceptRepository conceptRepository;

    private final ChapterRepository chapterRepository;

    public ConceptService(
            ConceptRepository conceptRepository,
            ChapterRepository chapterRepository
    ) {
        this.conceptRepository = conceptRepository;
        this.chapterRepository = chapterRepository;
    }

    @Transactional(readOnly = true)
    public ConceptResponse getConcept(Long conceptId) {

        Concept concept = conceptRepository.findById(conceptId)
                .orElseThrow(() ->
                        new NotFoundException(
                                "Concept not found: " + conceptId
                        )
                );

        return new ConceptResponse(
                concept.getId(),
                concept.getTitle(),
                concept.getSlug(),
                concept.getSummary(),
                concept.getSequenceNumber(),
                concept.getEstimatedLearningMinutes(),
                concept.getChapter().getTitle(),
                concept.getChapter().getSubject().getName(),
                concept.getChapter().getSubject().getGrade().getGradeNumber(),
                concept.getChapter().getSubject().getGrade().getBoard().getName()
        );
    }

    @Transactional(readOnly = true)
    public List<ConceptSummaryResponse> getConceptsByChapter(Long chapterId) {

        if (!chapterRepository.existsByIdAndActiveTrue(chapterId)) {
            throw new NotFoundException("Chapter not found: " + chapterId);
        }

        return conceptRepository
                .findByChapterIdAndActiveTrueOrderBySequenceNumberAsc(chapterId)
                .stream()
                .map(concept -> new ConceptSummaryResponse(
                        concept.getId(),
                        concept.getSequenceNumber(),
                        concept.getTitle(),
                        concept.getSummary(),
                        concept.getEstimatedLearningMinutes(),
                        concept.isAvailable()
                ))
                .toList();
    }
}
