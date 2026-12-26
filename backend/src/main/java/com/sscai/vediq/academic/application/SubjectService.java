package com.sscai.vediq.academic.application;

import com.sscai.vediq.academic.dto.SubjectResponse;
import com.sscai.vediq.academic.repository.SubjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SubjectService {

    private final SubjectRepository subjectRepository;

    public SubjectService(SubjectRepository subjectRepository) {
        this.subjectRepository = subjectRepository;
    }

    @Transactional(readOnly = true)
    public List<SubjectResponse> getSubjectsByGrade(Long gradeId) {

        return subjectRepository
                .findByGradeIdAndActiveTrueOrderByDisplayOrderAscIdAsc(gradeId)
                .stream()
                .map(subject -> new SubjectResponse(
                        subject.getId(),
                        subject.getCode(),
                        subject.getName(),
                        subject.getCategory(),
                        subject.getDescription(),
                        subject.isAvailable()
                ))
                .toList();
    }
}