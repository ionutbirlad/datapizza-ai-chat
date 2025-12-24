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
  const { activeChat, initializeNewChat, sendMessageStream } = useChat();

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

    // create temporary chat and get mock ID
    const newChat = initializeNewChat(query);

    // reset thread on this chat without appending on the old one
    const userId = `${newChat.id}-user`;
    const assistantId = `${newChat.id}-assistant`;

    setMessages([
      { id: userId, role: 'user', content: query, status: 'done' },
      { id: assistantId, role: 'assistant', content: '', status: 'streaming' },
    ]);

    setInput('');
    setIsStreaming(true);

    const { controller, done } = sendMessageStream(
      query,
      (delta) => {
        setMessages((prev) => {
          const copy = [...prev];
          const idx = copy.findIndex((m) => m.id === assistantId);
          if (idx === -1) return prev;
          copy[idx] = { ...copy[idx], content: copy[idx].content + delta, status: 'streaming' };
          return copy;
        });
      },
      (msg) => setError(msg),
    );

    abortRef.current = controller;

    try {
      await done;
    } finally {
      setMessages((prev) => {
        const copy = [...prev];
        const idx = copy.findIndex((m) => m.id === assistantId);
        if (idx === -1) return prev;
        copy[idx] = { ...copy[idx], status: 'done' };
        return copy;
      });

      setIsStreaming(false);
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
