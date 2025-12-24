import { api } from './api';
import { type UploadDocumentsResponse } from '../types/api';

export const documentsApi = {
  pingAuth() {
    return api<unknown>('/api/documents/?limit=1&offset=0');
  },
  uploadDocuments(documentsFormData: FormData) {
    return api<UploadDocumentsResponse>('/api/documents/', {
      method: 'POST',
      formData: documentsFormData,
    });
  },
};
