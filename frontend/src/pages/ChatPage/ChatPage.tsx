import { useMemo, useRef, useState, useEffect } from 'react';

import ChatThread from '../../components/ChatThread/ChatThread';
import ChatComposer from '../../components/ChatComposer/ChatComposer';

import { useChat } from '../../contexts/ChatProvider';

import type { ChatMessage } from '../../types/chat';

import './ChatPage.css';

function uid() {
  return Math.random().toString(16).slice(2);
}

export default function ChatPage() {
  const { activeChat, initializeNewChat, refreshChats } = useChat();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  const canSend = useMemo(() => !isStreaming && input.trim().length > 0, [isStreaming, input]);

  useEffect(() => {
    if (!activeChat) {
      setMessages([]);
      return;
    }

    if (isStreaming) return;

    setMessages([
      {
        id: `${activeChat.id}-user`,
        role: 'user',
        content: activeChat.query ?? '',
        status: 'done',
      },
      {
        id: `${activeChat.id}-assistant`,
        role: 'assistant',
        content: activeChat.response ?? '',
        status: 'done',
      },
    ]);
  }, [activeChat, activeChat?.id, isStreaming]);

  const handleSubmit = async () => {
    setError(null);
    if (!canSend) return;

    abortRef.current?.abort();

    const query = input.trim();

    // ✅ 1) crea subito la nuova chat e ottieni l'id temp
    const newChat = initializeNewChat(query);

    // ✅ 2) reset thread su questa chat (non append a quello vecchio)
    const userId = `${newChat.id}-user`;
    const assistantId = `${newChat.id}-assistant`;

    setMessages([
      { id: userId, role: 'user', content: query, status: 'done' },
      { id: assistantId, role: 'assistant', content: '', status: 'streaming' },
    ]);

    setInput('');
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        signal: controller.signal,
        body: JSON.stringify({ query, history: [] }),
      });

      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);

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
            const delta = chunk.delta;

            setMessages((prev) => {
              const copy = [...prev];
              const idx = copy.findIndex((m) => m.id === assistantId);
              if (idx === -1) return prev;
              copy[idx] = { ...copy[idx], content: copy[idx].content + delta, status: 'streaming' };
              return copy;
            });
          }

          if (chunk?.type === 'error') {
            setError(typeof chunk.message === 'string' ? chunk.message : 'Errore stream');
            controller.abort();
            break;
          }
        }
      }
    } finally {
      setMessages((prev) => {
        const copy = [...prev];
        const idx = copy.findIndex((m) => m.id === assistantId);
        if (idx === -1) return prev;
        copy[idx] = { ...copy[idx], status: 'done' };
        return copy;
      });

      setIsStreaming(false);
      await refreshChats(); // aggiorna la sidebar e seleziona ultima, come hai deciso
      abortRef.current = null;
    }
  };

  const handleStop = () => {
    abortRef.current?.abort();
    abortRef.current = null;

    setIsStreaming(false);
    setMessages((prev) => {
      const copy = [...prev];
      const last = copy[copy.length - 1];
      if (last?.role === 'assistant' && last.status === 'streaming') {
        copy[copy.length - 1] = { ...last, status: 'done' };
      }
      return copy;
    });
  };

  return (
    <section className="chatPage">
      <header className="chatPage__header">
        <h1 className="chatPage__title">Chat</h1>
        <p className="chatPage__hint">Risposta in streaming NDJSON (MVP).</p>
      </header>

      {error && <p className="chatPage__error">{error}</p>}

      <div className="chatPage__body">
        <ChatThread messages={messages} />
        <ChatComposer
          value={input}
          onChange={setInput}
          onSubmit={handleSubmit}
          onStop={handleStop}
          disabled={false}
          isStreaming={isStreaming}
        />
      </div>
    </section>
  );
}
