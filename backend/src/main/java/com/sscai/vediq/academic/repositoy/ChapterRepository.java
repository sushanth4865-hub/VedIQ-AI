package com.sscai.vediq.academic.repository;

import com.sscai.vediq.academic.domain.Chapter;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChapterRepository extends JpaRepository<Chapter, Long> {
    List<Chapter> findBySubjectIdAndActiveTrueOrderByChapterNumberAsc(
            Long subjectId
    );

    boolean existsByIdAndActiveTrue(Long id);
}
