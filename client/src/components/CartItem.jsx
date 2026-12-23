import { money } from '../api';

export default function CartItem({ item, onUpdate, onRemove }) {
  return (
    <div className="row">
      <img src={item.thumbnail} alt="" />
      <div className="grow">
        <p>{item.title}</p>
        <strong>{money(item.lineTotal)}</strong>
      </div>
      <button aria-label="Decrease quantity" disabled={item.quantity <= 1}
        onClick={() => onUpdate(item.quantity - 1)}>−</button>
      <span>{item.quantity}</span>
      <button aria-label="Increase quantity" disabled={item.quantity >= item.stock}
        onClick={() => onUpdate(item.quantity + 1)}>+</button>
      <button className="plain" onClick={onRemove}>Remove</button>
    </div>
  );
}
