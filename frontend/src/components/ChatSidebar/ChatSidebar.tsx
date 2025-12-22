import { type Chat } from '../../types/chat';
import { useChat } from '../../contexts/ChatProvider';

import './ChatSidebar.css';

export default function ChatSidebar() {
  const { chatList } = useChat();

  return (
    <div className="chatSidebar">
      <h2 className="chatSidebar__title">Chats</h2>

      {chatList === null ? (
        <div className="chatSidebar__state">
          <p>Caricamento conversazioni…</p>
        </div>
      ) : chatList.length === 0 ? (
        <div className="chatSidebar__state">
          <p>Al momento non hai conversazioni attive</p>
        </div>
      ) : (
        <ul className="chatSidebar__list">
          {chatList.map((chat: Chat) => (
            <li key={chat.id} className="chatSidebar__item chatSidebar__item--active">
              {chat.id}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
