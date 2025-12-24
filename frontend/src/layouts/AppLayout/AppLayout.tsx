import { Outlet } from 'react-router-dom';
import AppHeader from '../../components/AppHeader/AppHeader';
import AppFooter from '../../components/AppFooter/AppFooter';
import ChatSidebar from '../../components/ChatSidebar/ChatSidebar';

import { ChatProvider } from '../../contexts/ChatProvider';
import { UiProvider } from '../../contexts/UiProvider';

import './AppLayout.css';

export default function AppLayout() {
  return (
    <UiProvider>
      <div className="appLayout">
        <AppHeader />

        <div className="appLayout__body">
          <ChatProvider>
            <aside className="appLayout__sidebar">
              <ChatSidebar />
            </aside>

            <main className="appLayout__content">
              <Outlet />
            </main>
          </ChatProvider>
        </div>

        <AppFooter />
      </div>
    </UiProvider>
  );
}
