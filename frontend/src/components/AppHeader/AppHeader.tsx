import './AppHeader.css';

export default function AppHeader() {
  return (
    <header className="appHeader">
      <div className="appHeader__brand">Datapizza 🍕</div>

      <nav className="appHeader__nav">
        <span className="appHeader__user">User</span>
      </nav>
    </header>
  );
}
