import { useMemo, useState } from 'react';

import ChatThread from '../../components/ChatThread/ChatThread';
import ChatComposer from '../../components/ChatComposer/ChatComposer';
import type { ChatMessage } from '../../types/chat';

import './ChatPage.css';

function uid() {
  return Math.random().toString(16).slice(2);
}

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSend = useMemo(() => !isStreaming && input.trim().length > 0, [isStreaming, input]);

  const handleSubmit = () => {
    setError(null);
    if (!canSend) return;

    const userMsg: ChatMessage = {
      id: uid(),
      role: 'user',
      content: input.trim(),
      status: 'done',
    };

    const assistantMsg: ChatMessage = {
      id: uid(),
      role: 'assistant',
      content: '',
      status: 'streaming',
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput('');
    setIsStreaming(true);

    // TODO: qui attaccherai la POST /api/chat con streaming NDJSON
    // Per ora simuliamo fine risposta:
    window.setTimeout(() => {
      setMessages((prev) => {
        const copy = [...prev];
        const last = copy[copy.length - 1];
        if (last && last.role === 'assistant') {
          copy[copy.length - 1] = {
            ...last,
            content: 'Risposta mock (placeholder UI pronta).',
            status: 'done',
          };
        }
        return copy;
      });
      setIsStreaming(false);
    }, 400);
  };

  const handleStop = () => {
    // TODO: qui abort controller quando implementi streaming
    setIsStreaming(false);
    setMessages((prev) => {
      const copy = [...prev];
      const last = copy[copy.length - 1];
      if (last && last.role === 'assistant' && last.status === 'streaming') {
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
