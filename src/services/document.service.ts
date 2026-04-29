import { getDocumentsApi } from '../api/documents.api';
import { Document } from '../types/document.types';
import { Platform } from 'react-native';

const MOCK_DOCUMENTS: Document[] = [
  {
    id: 1,
    title: 'SIP',
    description: 'Signal Interlocking Plan',
    file_path: '/docs/sample.pdf',
    access_type: 'Static',
  },
  {
    id: 2,
    title: 'User Manual 2024',
    description: 'Guidelines and operations manual for the site',
    file_path: '/docs/sample.pdf',
    access_type: 'Public',
  },
];

export const fetchDocumentsService = async (): Promise<Document[]> => {
  try {
    console.log('Fetching documents from API...');
    const data = await getDocumentsApi();
    return data;
  } catch (error) {
    console.warn('API failed or not configured, using fallback MOCK_DOCUMENTS:', error);
    // If backend is not available, mock data acts as fallback
    // In actual production, you might want to show an error if mock data is not preferred
    return MOCK_DOCUMENTS;
  }
};
