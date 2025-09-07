const API_URL = import.meta.env.VITE_API_URL;

export const api = {
  async createLead(payload) {
    const res = await fetch(`${API_URL}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },
  async login(email, password) {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },
  async getLeads({ page=1, limit=10, sort='createdAt', order='desc', q='' }, token) {
    const params = new URLSearchParams({ page, limit, sort, order });
    if (q) params.set('q', q);
    const res = await fetch(`${API_URL}/api/leads?${params.toString()}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw await res.json();
    return res.json();
  }
};
