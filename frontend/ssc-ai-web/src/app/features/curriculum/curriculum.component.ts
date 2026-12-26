import { ChangeDetectionStrategy, Component, computed, inject, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { catchError, map, of } from "rxjs";

import type { Subject } from './models/subject.model';
import { CurriculumService } from "./service/curriculum.service";
import { SubjectCardComponent } from "./components/subject-card/subject-card.component";

// Database ID of AP SSC Class 10, as seeded by the Flyway migrations.
const CLASS_10_GRADE_ID = 1;

type SubjectsState =
  | { readonly status: 'loading' }
  | { readonly status: 'loaded'; readonly subjects: readonly Subject[] }
  | { readonly status: 'error' };

@Component({
  selector: 'app-curriculum',
  standalone: true,
  templateUrl: './curriculum.component.html',
  styleUrl: './curriculum.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SubjectCardComponent]
})
export class CurriculumComponent{

  private readonly curriculumService = inject(CurriculumService);

  protected readonly state = toSignal(
    this.curriculumService.getSubjects(CLASS_10_GRADE_ID).pipe(
      map((subjects): SubjectsState => ({ status: 'loaded', subjects })),
      catchError(() => of<SubjectsState>({ status: 'error' }))
    ),
    { initialValue: { status: 'loading' } as SubjectsState }
  );

  protected readonly subjects = computed<readonly Subject[]>(() => {
    const state = this.state();
    return state.status === 'loaded' ? state.subjects : [];
  });

  protected readonly onlyAvailable = signal(false);

  protected readonly filteredSubjects = computed(()=>this.onlyAvailable()?this.subjects().filter(subject => subject.available):this.subjects());

  protected readonly visibleSubjectsCount = computed(()=>this.filteredSubjects().length);
}