import React, { type ReactNode, useEffect } from 'react';

import './Modal.css';

export default function Modal({
  isOpen,
  title,
  onClose,
  children,
}: {
  isOpen: boolean;
  title?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal" onMouseDown={handleOverlayClick}>
      <div className="modal__panel" role="dialog" aria-modal="true" aria-label={title ?? 'Modal'}>
        <header className="modal__header">
          {title && <h2 className="modal__title">{title}</h2>}
          <button className="modal__close" type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        <div className="modal__body">{children}</div>
      </div>
    </div>
  );
}
