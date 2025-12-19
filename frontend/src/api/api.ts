type ApiResult<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; data?: unknown };

type ApiOptions = {
  method?: 'GET' | 'POST';
  body?: unknown;
};

export async function api<T>(url: string, options: ApiOptions = {}): Promise<ApiResult<T>> {
  const res = await fetch(url, {
    method: options.method ?? 'GET',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!res.ok) {
    return { ok: false, status: res.status };
  }

  const data = (await res.json()) as T;
  return { ok: true, status: res.status, data };
}
