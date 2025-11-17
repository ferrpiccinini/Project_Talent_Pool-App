export type Task = {
  id: number;
  name: string;
  description?: string | null;
  priority: string;
  expectedFinishDate?: Date | null;
  finished: boolean;
};