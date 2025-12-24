export type ApiErrorKind = 'network' | 'abort' | 'http' | 'parse';

export type ApiResult<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; kind: ApiErrorKind; errorMessage: string; data?: unknown };

type ApiOptions = {
  method?: 'GET' | 'POST';
  body?: unknown; // JSON body
  formData?: FormData; // multipart body
};

async function readErrorPayload(res: Response): Promise<{ data?: unknown; message?: string }> {
  // prova JSON
  try {
    const data = await res.json();
    const msg =
      (data as any)?.message ||
      (data as any)?.detail ||
      (typeof data === 'string' ? data : undefined);

    return { data, message: typeof msg === 'string' ? msg : undefined };
  } catch {
    // prova testo
    try {
      const text = await res.text();
      return { data: text, message: text || undefined };
    } catch {
      return {};
    }
  }
}

export async function api<T>(url: string, options: ApiOptions = {}): Promise<ApiResult<T>> {
  const isMultipart = !!options.formData;

  try {
    const res = await fetch(url, {
      method: options.method ?? 'GET',
      credentials: 'include',
      headers: isMultipart ? undefined : { 'Content-Type': 'application/json' },
      body: isMultipart
        ? options.formData
        : options.body
          ? JSON.stringify(options.body)
          : undefined,
    });

    if (!res.ok) {
      const { data, message } = await readErrorPayload(res);
      const fallback = `Request fallita (HTTP ${res.status}).`;
      return {
        ok: false,
        status: res.status,
        kind: 'http',
        errorMessage: message ?? fallback,
        data,
      };
    }

    const data = (await res.json()) as T;
    return { ok: true, status: res.status, data };
  } catch (e: any) {
    if (e?.name === 'AbortError') {
      return {
        ok: false,
        status: 0,
        kind: 'abort',
        errorMessage: 'Richiesta annullata.',
      };
    }

    return {
      ok: false,
      status: 0,
      kind: 'network',
      errorMessage: 'Errore di rete. Controlla la connessione e riprova.',
    };
  }
}
