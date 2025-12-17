import { Outlet } from 'react-router-dom';
import './GuestLayout.css';

export default function GuestLayout() {
  return (
    <div className="guestLayout">
      <main className="guestLayout__main">
        <Outlet />
      </main>
    </div>
  );
}
