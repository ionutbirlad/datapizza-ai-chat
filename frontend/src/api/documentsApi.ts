import { api } from './api';

export const documentsApi = {
  pingAuth() {
    return api<unknown>('/api/documents/?limit=1&offset=0');
  },
};
