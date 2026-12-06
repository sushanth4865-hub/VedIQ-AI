export interface Subject {
  readonly id: number;
  readonly code: string;
  readonly name: string;
  readonly category: string;
  readonly description: string;
  readonly icon: string;
  readonly available: boolean;
}