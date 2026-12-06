import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import type { Subject } from './models/subject.model';
import { CURRICULUM_SUBJECTS } from "./constants/curricuum.constants";
import { SubjectCardComponent } from "./components/subject-card/subject-card.component";

@Component({
  selector: 'app-curriculum',
  standalone: true,
  templateUrl: './curriculum.component.html',
  styleUrl: './curriculum.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SubjectCardComponent]
})
export class CurriculumComponent{

  protected readonly subjects: readonly Subject[] = CURRICULUM_SUBJECTS;

  protected readonly onlyAvailable = signal(false);

  protected readonly filteredSubjects = computed(()=>this.onlyAvailable()?this.subjects.filter(subject => subject.available):this.subjects);

  protected readonly visibleSubjectsCount = computed(()=>this.filteredSubjects().length);
}