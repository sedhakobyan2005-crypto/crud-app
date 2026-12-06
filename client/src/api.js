const BASE = '/api/products';

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Request failed');
  }
  return res.status === 204 ? null : res.json();
}

export const getProducts = () => request(BASE);
export const createProduct = (p) => request(BASE, { method: 'POST', body: JSON.stringify(p) });
export const updateProduct = (id, p) => request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(p) });
export const deleteProduct = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
