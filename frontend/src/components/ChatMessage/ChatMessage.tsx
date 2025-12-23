import ChatMessageRenderer from '../ChatMessageRenderer/ChatMessageRenderer';

import type { ChatMessage as ChatMessageType } from '../../types/chat';

import './ChatMessage.css';

export default function ChatMessage({ message }: { message: ChatMessageType }) {
  const isUser = message.role === 'user';

  return (
    <div className={`chatMessage ${isUser ? 'chatMessage--user' : 'chatMessage--assistant'}`}>
      <div className="chatMessage__bubble">
        <div className="chatMessage__text">
          <div className="chatMessageContent">
            <ChatMessageRenderer
              content={
                message.content && message.content.length > 0
                  ? message.content
                  : message.status === 'streaming'
                    ? '…'
                    : ''
              }
            />
          </div>
        </div>

        {message.status === 'streaming' && (
          <span className="chatMessage__cursor" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
