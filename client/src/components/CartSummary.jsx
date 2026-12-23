import { money } from '../api';

export default function CartSummary({ summary, onClear }) {
  if (!summary) return null;
  return (
    <aside>
      <h2>Summary</h2>
      <p>Items: {summary.totalItems}</p>
      <p>Subtotal: {money(summary.subtotal)}</p>
      <p>Discount: −{money(summary.discount)}</p>
      <p><strong>Total: {money(summary.total)}</strong></p>
      <button className="plain" onClick={onClear}>Empty cart</button>
    </aside>
  );
}
