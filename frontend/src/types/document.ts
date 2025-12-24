export type DocumentStatus = 'ingested' | 'pending' | 'error';

export type Document = {
  id: string;
  filename: string;
  content_type: string;
  upload_date: string;
  status: DocumentStatus;
  page_count: number;
  file_hash: string;
};
