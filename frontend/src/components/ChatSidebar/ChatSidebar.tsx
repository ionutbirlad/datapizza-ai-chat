import { type Chat } from '../../types/chat';

import { useChat } from '../../contexts/ChatProvider';

import './ChatSidebar.css';

export default function ChatSidebar() {
  const { chatList } = useChat();

  return (
    <div className="chatSidebar">
      <h2 className="chatSidebar__title">Chats</h2>

      <ul className="chatSidebar__list">
        {chatList?.map((chat: Chat) => (
          <li key={chat.id} className="chatSidebar__item chatSidebar__item--active">
            {chat.id}
          </li>
        ))}
      </ul>
    </div>
  );
}
