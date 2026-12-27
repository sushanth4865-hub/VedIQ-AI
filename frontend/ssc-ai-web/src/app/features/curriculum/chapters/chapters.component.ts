import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import type { Chapter } from '../models/chapter.model';
import { CurriculumService } from '../service/curriculum.service';
import { ChapterItemComponent } from './chapter-item/chapter-item.component';

type ChaptersState =
  | { readonly status: 'loading' }
  | { readonly status: 'loaded'; readonly chapters: readonly Chapter[] }
  | { readonly status: 'not-found' }
  | { readonly status: 'error' };

@Component({
  selector: 'app-chapters',
  standalone: true,
  imports: [RouterLink, ChapterItemComponent],
  templateUrl: './chapters.component.html',
  styleUrl: './chapters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChaptersComponent {

  private readonly route = inject(ActivatedRoute);

  private readonly curriculumService = inject(CurriculumService);

  protected readonly state = toSignal(
    this.route.paramMap.pipe(
      map(params => Number(params.get('subjectId'))),
      switchMap(subjectId =>
        this.curriculumService.getChapters(subjectId).pipe(
          map((chapters): ChaptersState => ({ status: 'loaded', chapters })),
          catchError((error: unknown) => of<ChaptersState>({
            status: error instanceof HttpErrorResponse && error.status === 404
              ? 'not-found'
              : 'error'
          })),
          startWith({ status: 'loading' } as ChaptersState)
        )
      )
    ),
    { initialValue: { status: 'loading' } as ChaptersState }
  );
}
