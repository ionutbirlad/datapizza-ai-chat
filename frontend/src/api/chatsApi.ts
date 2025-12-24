import { api } from './api';
import { type ChatListResponse } from '../types/api';

export const chatsApi = {
  getChatList() {
    return api<ChatListResponse>('/api/chat/?limit=20&offset=0', {
      method: 'GET',
    });
  },
  sendMessageStream(
    query: string,
    onDelta: (delta: string) => void,
    onError?: (message: string) => void,
    signal?: AbortSignal,
  ) {
    const controller = new AbortController();

    // se ti arriva un signal (dal provider), fai “forward” dell’abort
    if (signal) {
      if (signal.aborted) controller.abort();
      else signal.addEventListener('abort', () => controller.abort(), { once: true });
    }

    const done = (async () => {
      const res = await fetch('/api/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        signal: controller.signal,
        body: JSON.stringify({ query, history: [] }),
      });

      if (!res.ok || !res.body) {
        onError?.(`Errore chat (HTTP ${res.status}).`);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const rawLine of lines) {
          const line = rawLine.replace(/\r/g, '').trim();
          if (!line) continue;

          let chunk: any;
          try {
            chunk = JSON.parse(line);
          } catch {
            continue;
          }

          if (chunk?.type === 'content' && typeof chunk.delta === 'string') {
            onDelta(chunk.delta);
          }

          if (chunk?.type === 'error') {
            const msg = typeof chunk.message === 'string' ? chunk.message : 'Errore stream';
            onError?.(msg);
            controller.abort();
            return;
          }
        }
      }
    })();

    return { controller, done };
  },
};
