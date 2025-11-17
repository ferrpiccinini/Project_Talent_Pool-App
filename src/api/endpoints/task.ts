import api from "../axios";

import type { Task } from "../../types/taskType";

export const getTaskbyListId = async (listId: number): Promise<Task[]> => {
  const response = await api.get(`/lists/${listId}/tasks`);
  return response.data as Task[];
};

export const createTask = async (listId:number, data: Partial<Task>): Promise<Task> => {
  const response = await api.post(`/lists/${listId}/tasks`, data);
  return response.data as Task;
};

export const deleteTask = async (listId:number, id: number): Promise<void> => {
  await api.delete(`/lists/${listId}/tasks/${id}`);
};

export const updateTask = async (listId:number, id:number, data: Partial<Task>): Promise<Task> => {
  const updateTaskDtos = {
    name: data.name,
    description: data.description,
    priority: data.priority,
    expectedFinishDate: data.expectedFinishDate,
    finished: data.finished,
  };
  const response = await api.put(`/lists/${listId}/tasks/${id}`, updateTaskDtos);
  return response.data as Task;
};

