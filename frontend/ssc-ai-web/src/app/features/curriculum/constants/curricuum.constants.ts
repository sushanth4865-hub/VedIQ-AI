import type { Subject } from '../models/subject.model';

export const CURRICULUM_SUBJECTS: readonly Subject[] = [
  {
    id: 1,
    code: 'PHYSICAL_SCIENCE',
    name: 'Physical Science',
    category: 'SCIENCE',
    description:
      'Explore chemical reactions, electricity, light, and the science behind everyday life.',
    icon: '⚗️',
    available: true
   }
  ,
  {
    id: 2,
    code: 'BIOLOGICAL_SCIENCE',
    name: 'Biological Science',
    category: 'SCIENCE',
    description:
      'Discover living organisms, life processes, genetics, and the natural world.',
    icon: '🧬',
    available: false
  },
  {
    id: 3,
    code: 'MATHEMATICS',
    name: 'Mathematics',
    category: 'MATHEMATICS',
    description:
      'Build your understanding of algebra, geometry, trigonometry, and mathematical reasoning.',
    icon: '📐',
    available: false
  }
];