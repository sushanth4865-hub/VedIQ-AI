import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import type { ConceptSummary } from '../../models/concept.model';
import { CurriculumService } from '../../service/curriculum.service';

type ConceptsState =
  | { readonly status: 'loading' }
  | { readonly status: 'loaded'; readonly concepts: readonly ConceptSummary[] }
  | { readonly status: 'error' };

@Component({
  selector: 'app-concept-list',
  standalone: true,
  templateUrl: './concept-list.component.html',
  styleUrl: './concept-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConceptListComponent {

  readonly chapterId = input.required<number>();

  private readonly curriculumService = inject(CurriculumService);

  protected readonly state = toSignal(
    toObservable(this.chapterId).pipe(
      switchMap(chapterId =>
        this.curriculumService.getConcepts(chapterId).pipe(
          map((concepts): ConceptsState => ({ status: 'loaded', concepts })),
          catchError(() => of<ConceptsState>({ status: 'error' })),
          startWith({ status: 'loading' } as ConceptsState)
        )
      )
    ),
    { initialValue: { status: 'loading' } as ConceptsState }
  );
}
