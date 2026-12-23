export const money = n => '₹' + n.toLocaleString('en-IN');

async function request(url, method = 'GET', body) {
  const res = await fetch('/api' + url, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body)
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) throw new Error(data?.message || 'Cannot reach the server');
  return data;
}

export const api = {
  products: q => request(q ? `/products/search?q=${encodeURIComponent(q)}` : '/products'),
  product: id => request(`/products/${id}`),
  cart: () => request('/cart'),
  summary: () => request('/cart/summary'),
  add: productId => request('/cart', 'POST', { productId, quantity: 1 }),
  update: (id, quantity) => request(`/cart/${id}`, 'PUT', { quantity }),
  remove: id => request(`/cart/${id}`, 'DELETE'),
  clear: () => request('/cart', 'DELETE')
};
