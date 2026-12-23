import { Router } from 'express';
import { findProduct } from './products.js';

const router = Router();
let items = []; // in memory: resets when the server restarts

const money = (n) => Math.round(n * 100) / 100;
const fail = (res, status, message) => res.status(status).json({ message });
const valid = (q) => Number.isInteger(q) && q > 0;

router.get('/', (req, res) => res.json(items));

router.get('/summary', (req, res) => {
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = items.reduce((s, i) => s + i.price * i.quantity * i.discountPercentage / 100, 0);
  res.json({
    totalItems: items.reduce((s, i) => s + i.quantity, 0),
    subtotal: money(subtotal),
    discount: money(discount),
    total: money(subtotal - discount),
  });
});

router.post('/', async (req, res) => {
  const { productId, quantity = 1 } = req.body || {};
  if (!valid(quantity)) return fail(res, 400, 'Quantity must be a positive whole number');
  const p = await findProduct(productId);
  if (!p) return fail(res, 404, 'Product not found');
  let item = items.find((i) => i.id === p.id);
  const total = (item?.quantity || 0) + quantity;
  if (total > p.stock) return fail(res, 400, `Only ${p.stock} in stock`);
  if (item) item.quantity = total;
  else {
    const { id, title, price, discountPercentage, stock } = p;
    item = { id, title, price, discountPercentage, stock, quantity };
    items.push(item);
  }
  res.status(201).json(item);
});

router.put('/:id', (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  const { quantity } = req.body || {};
  if (!item) return fail(res, 404, 'Item not in cart');
  if (!valid(quantity)) return fail(res, 400, 'Quantity must be a positive whole number');
  if (quantity > item.stock) return fail(res, 400, `Only ${item.stock} in stock`);
  item.quantity = quantity;
  res.json(item);
});

router.delete('/:id', (req, res) => {
  const before = items.length;
  items = items.filter((i) => i.id !== Number(req.params.id));
  if (items.length === before) return fail(res, 404, 'Item not in cart');
  res.json({ message: 'Item removed' });
});

router.delete('/', (req, res) => {
  items = [];
  res.json({ message: 'Cart cleared' });
});

export default router;
