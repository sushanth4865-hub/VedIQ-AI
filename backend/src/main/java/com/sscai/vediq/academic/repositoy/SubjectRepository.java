package com.sscai.vediq.academic.repository;


import com.sscai.vediq.academic.domain.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SubjectRepository extends JpaRepository<Subject, Long> {
    List<Subject> findByGradeIdAndActiveTrueOrderByDisplayOrderAscIdAsc(
            Long gradeId
    );

    boolean existsByIdAndActiveTrue(Long id);
}
