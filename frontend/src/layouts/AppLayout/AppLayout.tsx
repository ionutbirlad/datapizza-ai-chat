import { Outlet } from 'react-router-dom';
import AppHeader from '../../components/AppHeader/AppHeader';
import AppFooter from '../../components/AppFooter/AppFooter';
import ChatSidebar from '../../components/ChatSidebar/ChatSidebar';
import './AppLayout.css';

export default function AppLayout() {
  return (
    <div className="appLayout">
      <AppHeader />

      <div className="appLayout__body">
        <aside className="appLayout__sidebar">
          <ChatSidebar />
        </aside>

        <main className="appLayout__content">
          <Outlet />
        </main>
      </div>

      <AppFooter />
    </div>
  );
}
