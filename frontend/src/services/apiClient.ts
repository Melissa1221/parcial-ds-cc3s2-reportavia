const BASE_URL = 'http://localhost:3001/api';

class ApiClient {
  constructor(private baseURL: string) {}

  private async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const res = await fetch(`${this.baseURL}${path}`, {
      headers: options.body instanceof FormData
        ? {}
        : { 'Content-Type': 'application/json' },
      ...options,
    });
    if (!res.ok) {
      const { error } = await res.json().catch(() => ({ error: res.statusText }));
      throw new Error(error || `HTTP ${res.status}`);
    }
    if (res.status === 204) return undefined as T;
    return res.json();
  }

  get<T>(path: string)                            { return this.request<T>(path); }
  post<T>(path: string, body: any)                { return this.request<T>(path, { method: 'POST', body: JSON.stringify(body) }); }
  postForm<T>(path: string, form: FormData)       { return this.request<T>(path, { method: 'POST', body: form }); }
  put<T>(path: string, body: any)                 { return this.request<T>(path, { method: 'PUT', body: JSON.stringify(body) }); }
  patch<T>(path: string, body?: any)              { return this.request<T>(path, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined }); }
  del<T>(path: string)                            { return this.request<T>(path, { method: 'DELETE' }); }
}

export const api = new ApiClient(BASE_URL);
export const FILES_BASE = 'http://localhost:3001';
