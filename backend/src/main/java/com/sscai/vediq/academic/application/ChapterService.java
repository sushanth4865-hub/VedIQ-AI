package com.sscai.vediq.academic.application;

import com.sscai.vediq.academic.dto.ChapterResponse;
import com.sscai.vediq.academic.repository.ChapterRepository;
import com.sscai.vediq.academic.repository.SubjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ChapterService {

    private final ChapterRepository chapterRepository;
    private final SubjectRepository subjectRepository;

    public ChapterService(
            ChapterRepository chapterRepository,
            SubjectRepository subjectRepository
    ) {
        this.chapterRepository = chapterRepository;
        this.subjectRepository = subjectRepository;
    }

    @Transactional(readOnly = true)
    public List<ChapterResponse> getChaptersBySubject(Long subjectId) {

        if (!subjectRepository.existsByIdAndActiveTrue(subjectId)) {
            throw new NotFoundException("Subject not found: " + subjectId);
        }

        return chapterRepository
                .findBySubjectIdAndActiveTrueOrderByChapterNumberAsc(subjectId)
                .stream()
                .map(chapter -> new ChapterResponse(
                        chapter.getId(),
                        chapter.getChapterNumber(),
                        chapter.getTitle(),
                        chapter.getDescription()
                ))
                .toList();
    }
}
