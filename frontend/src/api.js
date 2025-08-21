const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function api(path, { method='GET', body, headers } = {}){
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(headers||{}) },
    credentials: 'include',
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok){
    const text = await res.text().catch(()=> '');
    throw new Error(text || `HTTP ${res.status}`);
  }
  const ct = res.headers.get('content-type') || '';
  return ct.includes('application/json') ? res.json() : res.arrayBuffer();
}

export const AuthApi = {
  me: () => api('/auth/me'),
  login: (email, password) => api('/auth/login', { method:'POST', body:{ email, password } }),
  register: (name, email, password) => api('/auth/register', { method:'POST', body:{ name, email, password } }),
  logout: () => api('/auth/logout', { method:'POST' })
};

export const TaskApi = {
  list: () => api('/api/tasks'),
  create: (title) => api('/api/tasks', { method:'POST', body:{ title } }),
  toggle: (id) => api(`/api/tasks/${id}/toggle`, { method:'PATCH' }),
  remove: (id) => api(`/api/tasks/${id}`, { method:'DELETE' }),
  exportExcel: async () => {
    const buf = await api('/api/tasks/export');
    const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob); const a=document.createElement('a');
    a.href=url; a.download='tareas.xlsx'; a.click(); URL.revokeObjectURL(url);
  }
}
