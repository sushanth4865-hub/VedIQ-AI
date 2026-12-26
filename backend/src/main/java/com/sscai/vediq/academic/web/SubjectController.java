package com.sscai.vediq.academic.controller;

import com.sscai.vediq.academic.dto.SubjectResponse;
import com.sscai.vediq.academic.application.SubjectService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/grades")
public class SubjectController {

    private final SubjectService subjectService;

    public SubjectController(SubjectService subjectService) {
        this.subjectService = subjectService;
    }

    @GetMapping("/{gradeId}/subjects")
    public List<SubjectResponse> getSubjects(
            @PathVariable("gradeId") Long gradeId) {
        System.out.println("Hello");
        return subjectService.getSubjectsByGrade(gradeId);
    }
}