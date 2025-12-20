import type { ChatMessage as ChatMessageType } from '../../types/chat';
import ChatMessage from '../ChatMessage/ChatMessage';
import './ChatThread.css';

export default function ChatThread({ messages }: { messages: ChatMessageType[] }) {
  return (
    <div className="chatThread">
      <div className="chatThread__inner">
        {messages.length === 0 ? (
          <div className="chatThread__empty">
            <p>Nessun messaggio ancora. Scrivi qualcosa per iniziare.</p>
          </div>
        ) : (
          messages.map((m) => <ChatMessage key={m.id} message={m} />)
        )}
      </div>
    </div>
  );
}
