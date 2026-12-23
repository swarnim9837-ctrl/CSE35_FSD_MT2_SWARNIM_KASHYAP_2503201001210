import { useEffect, useState } from 'react';
import { api } from './api';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import Footer from './components/Footer';

export default function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState(null);
  const [selected, setSelected] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadCart = async () => {
    const [list, totals] = await Promise.all([api.cart(), api.summary()]);
    setItems(list);
    setSummary(totals);
  };

  // run a cart action, then refresh the cart
  const act = async action => {
    setError('');
    try { await action(); await loadCart(); }
    catch (e) { setError(e.message); }
  };

  const openProduct = id => api.product(id).then(setSelected).catch(e => setError(e.message));

  useEffect(() => { act(() => Promise.resolve()); }, []);

  useEffect(() => {
    let stale = false;
    setLoading(true);
    const timer = setTimeout(() => {
      api.products(query)
        .then(data => !stale && setProducts(data))
        .catch(e => !stale && setError(e.message))
        .finally(() => !stale && setLoading(false));
    }, 300);
    return () => { stale = true; clearTimeout(timer); };
  }, [query]);

  const add = id => act(() => api.add(id));

  return (
    <>
      <Header count={summary?.totalItems || 0}
        onHome={() => { setShowCart(false); setSelected(null); setQuery(''); }}
        onCart={() => { setShowCart(true); setSelected(null); }} />
      <main id="products">
        {error && <p className="error" role="alert">{error}</p>}
        {showCart ? (
          <Cart items={items} summary={summary} act={act} />
        ) : selected ? (
          <ProductDetails product={selected} onAdd={add} onBack={() => setSelected(null)} />
        ) : (
          <>
            <SearchBar value={query} onChange={setQuery} />
            {loading ? <p>Loading products…</p>
              : <ProductList products={products} onAdd={add} onOpen={openProduct} />}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
