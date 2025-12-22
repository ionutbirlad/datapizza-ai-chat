import { type Chat } from '../../types/chat';
import { useChat } from '../../contexts/ChatProvider';

import './ChatSidebar.css';

export default function ChatSidebar() {
  const { chatList } = useChat();

  const hasChats = chatList && chatList.length > 0;

  return (
    <div className="chatSidebar">
      <h2 className="chatSidebar__title">Chats</h2>

      {hasChats ? (
        <ul className="chatSidebar__list">
          {chatList!.map((chat: Chat) => (
            <li key={chat.id} className="chatSidebar__item chatSidebar__item--active">
              {chat.id}
            </li>
          ))}
        </ul>
      ) : (
        <div className="chatSidebar__empty">
          <p>Al momento non hai conversazioni attive</p>
        </div>
      )}
    </div>
  );
}
