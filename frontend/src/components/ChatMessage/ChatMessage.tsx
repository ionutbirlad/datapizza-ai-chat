import type { ChatMessage as ChatMessageType } from '../../types/chat';
import './ChatMessage.css';

export default function ChatMessage({ message }: { message: ChatMessageType }) {
  const isUser = message.role === 'user';

  return (
    <div className={`chatMessage ${isUser ? 'chatMessage--user' : 'chatMessage--assistant'}`}>
      <div className="chatMessage__bubble">
        <p className="chatMessage__text">
          {message.content || (message.status === 'streaming' ? '…' : '')}
        </p>

        {message.status === 'streaming' && (
          <span className="chatMessage__cursor" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
