import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, throwError } from 'rxjs';

import { API_BASE_URL } from '../../../core/config/api.config';
import { toSubject } from '../mappers/subject.mapper';
import type { Chapter } from '../models/chapter.model';
import type { ConceptSummary } from '../models/concept.model';
import type { SubjectResponse } from '../models/subject-response.model';
import type { Subject } from '../models/subject.model';

@Injectable({
  providedIn: 'root'
})
export class CurriculumService {

  private readonly http = inject(HttpClient);

  private readonly apiBaseUrl = inject(API_BASE_URL);

  getSubjects(gradeId: number): Observable<readonly Subject[]> {
    if (!Number.isSafeInteger(gradeId) || gradeId <= 0) {
      return throwError(() => new Error(`Invalid grade id: ${gradeId}`));
    }

    return this.http
      .get<SubjectResponse[]>(`${this.apiBaseUrl}/grades/${gradeId}/subjects`)
      .pipe(map(responses => responses.map(toSubject)));
  }

  getChapters(subjectId: number): Observable<readonly Chapter[]> {
    if (!Number.isSafeInteger(subjectId) || subjectId <= 0) {
      return throwError(() => new Error(`Invalid subject id: ${subjectId}`));
    }

    return this.http
      .get<Chapter[]>(`${this.apiBaseUrl}/subjects/${subjectId}/chapters`);
  }

  getConcepts(chapterId: number): Observable<readonly ConceptSummary[]> {
    if (!Number.isSafeInteger(chapterId) || chapterId <= 0) {
      return throwError(() => new Error(`Invalid chapter id: ${chapterId}`));
    }

    return this.http
      .get<ConceptSummary[]>(`${this.apiBaseUrl}/chapters/${chapterId}/concepts`);
  }
}
