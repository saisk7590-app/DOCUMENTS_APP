import { apiClient } from './client';
import { Document } from '../types/document.types';

export const getDocumentsApi = async (): Promise<Document[]> => {
  const response = await apiClient.get<Document[]>('/documents');
  return response.data;
};
