
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'VedIQ AI | Learn STEM Visually',
    loadComponent: () =>
      import('./features/home/home.component')
        .then((module) => module.HomeComponent)
  },
  {
    path: 'curriculum',
    title: 'Class 10 Curriculum | VedIQ AI',
    loadComponent: () =>
      import('./features/curriculum/curriculum.component')
        .then((module) => module.CurriculumComponent)
  },
  {
    path: 'curriculum/:subjectId',
    title: 'Chapters | VedIQ AI',
    loadComponent: () =>
      import('./features/curriculum/chapters/chapters.component')
        .then((module) => module.ChaptersComponent)
  }
];
