export type Chat = {
  id: string;
  user_id?: string;
  created_at?: string;
  query?: string;
  response: string;
};

export type ChatMessageRole = 'user' | 'assistant';

export type ChatMessageStatus = 'streaming' | 'done' | 'error';

export type ChatMessage = {
  id: string;
  role: ChatMessageRole;
  content: string | undefined;
  status?: ChatMessageStatus;
};
