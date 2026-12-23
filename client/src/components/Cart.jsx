import { api } from '../api';
import CartItem from './CartItem';
import CartSummary from './CartSummary';

export default function Cart({ items, summary, act }) {
  if (!items.length) return <p>Your cart is empty. Go back to the shop to add something.</p>;
  return (
    <section className="cart">
      <div>
        {items.map(item => (
          <CartItem key={item.id} item={item}
            onUpdate={q => act(() => api.update(item.id, q))}
            onRemove={() => act(() => api.remove(item.id))} />
        ))}
      </div>
      <CartSummary summary={summary} onClear={() => act(api.clear)} />
    </section>
  );
}
