import type { Task } from "./taskType";

export type List = {
  id: number;
  name: string;
  tasks: Task[];
};