export interface ConceptSummary {
  readonly id: number;
  readonly sequenceNumber: number;
  readonly title: string;
  readonly summary: string | null;
  readonly estimatedLearningMinutes: number | null;
  readonly available: boolean;
}
