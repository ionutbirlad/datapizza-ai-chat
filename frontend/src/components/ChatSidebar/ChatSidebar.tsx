import { type Chat } from '../../types/chat';
import { useChat } from '../../contexts/ChatProvider';

import { getChatTitle } from '../../utils/helpers/functions';

import './ChatSidebar.css';

export default function ChatSidebar() {
  const { chatList, activeChat, setActiveChat } = useChat();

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
            <li
              key={chat.id}
              className={`chatSidebar__item ${chat.id === activeChat?.id && 'chatSidebar__item--active'}`}
              onClick={() => setActiveChat(chat)}
            >
              {getChatTitle(chat.response, 40)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
