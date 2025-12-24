import { type ReactNode, createContext, useContext, useMemo, useState } from 'react';

import Modal from '../components/Modal/Modal';
import DocumentsUploadForm from '../components/DocumentsUploadForm/DocumentsUploadForm';

type UiModal = 'documentsUpload' | null;

interface UiContextValue {
  openDocumentsUploadModal: () => void;
  closeModal: () => void;
  isDocumentsUploadModalOpen: boolean;
}

const UiContext = createContext<UiContextValue | undefined>(undefined);

export function UiProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<UiModal>(null);

  const openDocumentsUploadModal = () => setModal('documentsUpload');
  const closeModal = () => setModal(null);

  const value = useMemo(
    () => ({
      openDocumentsUploadModal,
      closeModal,
      isDocumentsUploadModalOpen: modal === 'documentsUpload',
    }),
    [modal],
  );

  return (
    <UiContext.Provider value={value}>
      {children}

      <Modal isOpen={modal === 'documentsUpload'} title="Carica documenti" onClose={closeModal}>
        <div>
          {/* <p>Seleziona uno o più PDF e caricali.</p> */}
          <DocumentsUploadForm />
        </div>
      </Modal>
    </UiContext.Provider>
  );
}

export function useUi() {
  const context = useContext(UiContext);
  if (!context) throw new Error('useUi must be used within UiContext');
  return context;
}
