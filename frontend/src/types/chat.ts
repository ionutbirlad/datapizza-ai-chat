export type ChatRole = 'user' | 'assistant';

export type ChatMessageStatus = 'streaming' | 'done' | 'error';

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  status?: ChatMessageStatus;
};
