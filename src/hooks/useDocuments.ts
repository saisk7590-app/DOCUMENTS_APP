import { useState, useEffect, useCallback } from 'react';
import { Document } from '../types/document.types';
import { fetchDocumentsService } from '../services/document.service';

export const useDocuments = () => {
  const [data, setData] = useState<Document[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadDocuments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const docs = await fetchDocumentsService();
      setData(docs);
    } catch (err: any) {
      setError(err?.message || 'Failed to load documents');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  return { data, loading, error, refetch: loadDocuments };
};
