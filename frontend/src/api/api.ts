type ApiResult<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; data?: unknown };

type ApiOptions = {
  method?: 'GET' | 'POST';
  body?: unknown; // JSON body
  formData?: FormData; // multipart body
};

export async function api<T>(url: string, options: ApiOptions = {}): Promise<ApiResult<T>> {
  const isMultipart = !!options.formData;

  const res = await fetch(url, {
    method: options.method ?? 'GET',
    credentials: 'include',
    headers: isMultipart ? undefined : { 'Content-Type': 'application/json' },
    body: isMultipart ? options.formData : options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!res.ok) {
    // MVP: non forziamo il parse dell'errore qui, basta lo status
    return { ok: false, status: res.status };
  }

  const data = (await res.json()) as T;
  return { ok: true, status: res.status, data };
}
