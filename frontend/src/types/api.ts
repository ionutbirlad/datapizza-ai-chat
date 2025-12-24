import { type Chat } from './chat';
import { type Document } from './document';

export type LoginResponse = {
  user_id: string;
};

export type ChatListResponse = Chat[];
export type UploadDocumentsResponse = Document[];
