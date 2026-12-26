import type { SubjectResponse } from '../models/subject-response.model';
import type { Subject } from '../models/subject.model';

const SUBJECT_ICONS = new Map<string, string>([
  ['PHYSICAL_SCIENCE', '⚗️'],
  ['BIOLOGICAL_SCIENCE', '🧬'],
  ['MATHEMATICS', '📐']
]);

const FALLBACK_ICON = '📘';

export function toSubject(dto: SubjectResponse): Subject {
  return {
    id: dto.id,
    code: dto.code,
    name: dto.name,
    category: dto.category,
    description: dto.description ?? '',
    icon: SUBJECT_ICONS.get(dto.code) ?? FALLBACK_ICON,
    available: dto.available
  };
}
