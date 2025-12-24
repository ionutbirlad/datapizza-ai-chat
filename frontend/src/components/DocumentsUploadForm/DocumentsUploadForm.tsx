import React, { useRef, useState } from 'react';

import { documentsApi } from '../../api/documentsApi';
import { useError } from '../../contexts/ErrorProvider/ErrorProvider';

import './DocumentsUploadForm.css';

export default function DocumentsUploadForm() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { notifyError } = useError();

  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const onPickFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setSuccess(null);

    const picked = Array.from(e.target.files ?? []);
    setFiles(picked);
  };

  const onUpload = async () => {
    setError(null);
    setSuccess(null);

    if (files.length === 0) {
      setError('Seleziona almeno un PDF.');
      return;
    }

    const isPdf = (f: File) =>
      f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf');

    if (files.some((f) => !isPdf(f))) {
      setError('Puoi caricare solo file PDF.');
      return;
    }

    setIsUploading(true);

    try {
      const fd = new FormData();
      files.forEach((f) => fd.append('files', f));

      const res = await documentsApi.uploadDocuments(fd);

      if (!res.ok) {
        const shouldBeGlobal = res.kind === 'network' || res.kind === 'abort' || res.status >= 500;

        if (shouldBeGlobal) notifyError(res.errorMessage);
        else setError(res.errorMessage);

        return;
      }

      setSuccess('Caricamento completato.');
      setFiles([]);
      if (inputRef.current) inputRef.current.value = '';
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="documentsUpload">
      <label className="documentsUpload__label">
        Seleziona PDF
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="application/pdf"
          onChange={onPickFiles}
          disabled={isUploading}
        />
      </label>

      {files.length > 0 && (
        <ul className="documentsUpload__fileList">
          {files.map((f) => (
            <li key={`${f.name}-${f.size}`}>
              {f.name} ({Math.round(f.size / 1024)} KB)
            </li>
          ))}
        </ul>
      )}

      {error && <p className="documentsUpload__error">{error}</p>}
      {success && <p className="documentsUpload__success">{success}</p>}

      <button type="button" onClick={onUpload} disabled={isUploading || files.length === 0}>
        Carica
      </button>
    </div>
  );
}
