import { api } from './api';
import { type ChatListResponse } from '../types/api';

export const chatsApi = {
  getChatList() {
    return api<ChatListResponse>('/api/chat/?limit=20&offset=0', {
      method: 'GET',
    });
  },
};
