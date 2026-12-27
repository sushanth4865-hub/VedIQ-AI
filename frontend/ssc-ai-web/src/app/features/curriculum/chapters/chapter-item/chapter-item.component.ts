import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

import type { Chapter } from '../../models/chapter.model';
import { ConceptListComponent } from '../concept-list/concept-list.component';

@Component({
  selector: 'app-chapter-item',
  standalone: true,
  imports: [ConceptListComponent],
  templateUrl: './chapter-item.component.html',
  styleUrl: './chapter-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChapterItemComponent {

  readonly chapter = input.required<Chapter>();

  protected readonly expanded = signal(false);

  // stays true after the first opening, so concepts are fetched only once
  protected readonly opened = signal(false);

  protected toggle(): void {
    this.expanded.update(value => !value);
    this.opened.set(true);
  }
}
