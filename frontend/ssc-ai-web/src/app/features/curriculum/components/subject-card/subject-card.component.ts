import {
  ChangeDetectionStrategy,
  Component,
  input
} from '@angular/core';

import type { Subject } from '../../models/subject.model';

@Component({
  selector: 'app-subject-card',
  standalone: true,
  templateUrl: './subject-card.component.html',
  styleUrl: './subject-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SubjectCardComponent {

  readonly subject = input.required<Subject>();

}