import api from "../axios";

import type { List } from "../../types/listType";

export const getAllLists = async (): Promise<List[]> => {
  const response = await api.get("/lists");
  return response.data as List[];
};

export const getListById = async (id: string): Promise<List> => {
  const response = await api.get(`/lists/${id}`);
  return response.data as List;
};

export const getListByName = async (name: string): Promise<List> => {
  const response = await api.get(`/lists/name/${name}`);
  return response.data as List;
};

export const createList = async (data: Partial<List>): Promise<List> => {
  const response = await api.post(`/lists`, data);
  return response.data as List;
};

export const putList = async (listId: number, data: Partial<List>): Promise<List> => {
  const updateListDTO = {
    name: data.name,
    tasks: data.tasks,
  };
  const response = await api.put<List>(`/lists/${listId}`, updateListDTO);
  return response.data;
};

export const deleteList = async (listId: number): Promise<Boolean> => {
  const response = await api.delete(`/lists/${listId}`);
  return response.data as Boolean;
};
