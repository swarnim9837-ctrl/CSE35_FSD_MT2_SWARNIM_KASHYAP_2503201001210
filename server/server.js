import express from 'express';
import catalog from './catalog.js';

const USE_DUMMYJSON = false; // true = load products from dummyjson.com
const USD_TO_INR = 90;       // demo rate for DummyJSON prices

const app = express();
app.use(express.json());

let products = []; // our "database"
let cart = [];     // [{ id, quantity }]

const findProduct = id => products.find(p => p.id === Number(id));
const view = p => ({ ...p, thumbnail: `/api/images/${p.id}` }); // images go through Express too
const round = n => Math.round(n * 100) / 100;
const fail = (res, code, message) => res.status(code).json({ message });
const validQty = (q, p) => Number.isInteger(q) && q >= 1 && q <= p.stock;
const cartItems = () => cart.map(({ id, quantity }) => {
  const p = findProduct(id);
  return { id, quantity, title: p.title, price: p.price, stock: p.stock,
    thumbnail: view(p).thumbnail, lineTotal: round(p.price * quantity) };
});

// Products. /search must come before /:id
app.get('/products', (req, res) => res.json(products.map(view)));
app.get('/products/search', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  res.json(products.filter(p =>
    `${p.title} ${p.category} ${p.description}`.toLowerCase().includes(q)).map(view));
});
app.get('/products/:id', (req, res) => {
  const p = findProduct(req.params.id);
  p ? res.json(view(p)) : fail(res, 404, 'Product not found');
});
app.get('/images/:id', async (req, res) => {
  const p = findProduct(req.params.id);
  if (!p) return res.sendStatus(404);
  try {
    const r = await fetch(p.thumbnail);
    if (!r.ok) return res.sendStatus(502);
    res.type(r.headers.get('content-type') || 'image/webp')
      .set('Cache-Control', 'public, max-age=86400')
      .send(Buffer.from(await r.arrayBuffer()));
  } catch { res.sendStatus(502); }
});

// Cart
app.get('/cart', (req, res) => res.json(cartItems()));
app.get('/cart/summary', (req, res) => {
  let totalItems = 0, subtotal = 0, discount = 0;
  for (const { id, quantity } of cart) {
    const p = findProduct(id);
    totalItems += quantity;
    subtotal += p.price * quantity;
    discount += p.price * quantity * p.discountPercentage / 100;
  }
  res.json({ totalItems, subtotal: round(subtotal), discount: round(discount),
    total: round(subtotal - discount) });
});
app.post('/cart', (req, res) => {
  const { productId, quantity = 1 } = req.body || {};
  const p = findProduct(productId);
  if (!p) return fail(res, 404, 'Product not found');
  const item = cart.find(i => i.id === p.id);
  const total = (item?.quantity || 0) + quantity;
  if (!validQty(quantity, p) || !validQty(total, p))
    return fail(res, 400, `Choose between 1 and ${p.stock} in total`);
  item ? (item.quantity = total) : cart.push({ id: p.id, quantity });
  res.status(201).json(cartItems());
});
app.put('/cart/:id', (req, res) => {
  const item = cart.find(i => i.id === Number(req.params.id));
  if (!item) return fail(res, 404, 'Item not in cart');
  const { quantity } = req.body || {};
  if (!validQty(quantity, findProduct(item.id))) return fail(res, 400, 'Invalid quantity');
  item.quantity = quantity;
  res.json(cartItems());
});
app.delete('/cart/:id', (req, res) => {
  if (!cart.some(i => i.id === Number(req.params.id))) return fail(res, 404, 'Item not in cart');
  cart = cart.filter(i => i.id !== Number(req.params.id));
  res.json(cartItems());
});
app.delete('/cart', (req, res) => { cart = []; res.json([]); });

if (USE_DUMMYJSON) {
  const response = await fetch('https://dummyjson.com/products?limit=0');
  if (!response.ok) throw new Error('Could not load products');
  products = (await response.json()).products
    .map(p => ({ ...p, price: Math.round(p.price * USD_TO_INR) }));
} else {
  products = catalog;
}
app.listen(5000, () => console.log(`API on :5000 with ${products.length} products`));
