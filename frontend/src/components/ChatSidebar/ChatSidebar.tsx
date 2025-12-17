import './ChatSidebar.css';

export default function ChatSidebar() {
  return (
    <div className="chatSidebar">
      <h2 className="chatSidebar__title">Chats</h2>

      <ul className="chatSidebar__list">
        <li className="chatSidebar__item chatSidebar__item--active">Chat 1</li>
        <li className="chatSidebar__item">Chat 2</li>
        <li className="chatSidebar__item">Chat 3</li>
      </ul>
    </div>
  );
}
