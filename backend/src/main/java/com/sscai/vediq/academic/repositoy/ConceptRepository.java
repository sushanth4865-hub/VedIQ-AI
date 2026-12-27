package com.sscai.vediq.academic.repository;

import com.sscai.vediq.academic.domain.Concept;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ConceptRepository extends JpaRepository<Concept, Long> {

    List<Concept> findByChapterIdAndActiveTrueOrderBySequenceNumberAsc(
            Long chapterId
    );
}
