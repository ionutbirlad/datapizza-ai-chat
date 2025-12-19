import { api } from './api';
import type { LoginResponse } from '../types/api';

export const authApi = {
  login(userId: string) {
    return api<LoginResponse>('/api/auth/login', {
      method: 'POST',
      body: { user_id: userId },
    });
  },
};
