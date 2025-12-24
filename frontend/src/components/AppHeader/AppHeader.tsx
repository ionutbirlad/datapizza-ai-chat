import { useUi } from '../../contexts/UiProvider';

import './AppHeader.css';

export default function AppHeader() {
  const { openDocumentsUploadModal } = useUi();
  return (
    <header className="appHeader">
      <div className="appHeader__brand">Datapizza 🍕</div>

      <nav className="appHeader__nav">
        <span onClick={openDocumentsUploadModal} className="appHeader__documents-modal-trigger">
          Carica documenti
        </span>
        <span className="appHeader__user">User</span>
      </nav>
    </header>
  );
}
