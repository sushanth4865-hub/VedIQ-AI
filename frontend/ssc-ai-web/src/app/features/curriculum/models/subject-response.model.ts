export interface SubjectResponse {
  readonly id: number;
  readonly code: string;
  readonly name: string;
  readonly category: string;
  readonly description: string | null;
  readonly available: boolean;
}