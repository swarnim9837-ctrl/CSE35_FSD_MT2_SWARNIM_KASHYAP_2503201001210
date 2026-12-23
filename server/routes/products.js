import { Router } from 'express';

const router = Router();
let cache; // dummyjson acts as our database, loaded once

export async function getProducts() {
  if (!cache) {
    const res = await fetch('https://dummyjson.com/products?limit=0');
    if (!res.ok) throw Object.assign(new Error('Product source unavailable'), { status: 502 });
    cache = (await res.json()).products;
  }
  return cache;
}

export const findProduct = async (id) => (await getProducts()).find((p) => p.id === Number(id));

// hide dummyjson image URLs so the browser only talks to this server
export const clean = ({ thumbnail, images, ...p }) => p;

router.get('/', async (req, res) => res.json((await getProducts()).map(clean)));

// must be declared before /:id
router.get('/search', async (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  const list = (await getProducts()).filter((p) =>
    `${p.title} ${p.category} ${p.description}`.toLowerCase().includes(q));
  res.json(list.map(clean));
});

router.get('/:id/image', async (req, res) => {
  const product = await findProduct(req.params.id);
  if (!product) return res.sendStatus(404);
  const img = await fetch(product.thumbnail);
  if (!img.ok) return res.sendStatus(502);
  res.type(img.headers.get('content-type') || 'image/webp');
  res.set('Cache-Control', 'public, max-age=86400');
  res.send(Buffer.from(await img.arrayBuffer()));
});

router.get('/:id', async (req, res) => {
  const product = await findProduct(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(clean(product));
});

export default router;
