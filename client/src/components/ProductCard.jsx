import { money } from '../api';

export default function ProductCard({ product, onAdd, onOpen }) {
  return (
    <article className="card">
      <button className="link" onClick={() => onOpen(product.id)}>
        <img src={product.thumbnail} alt="" loading="lazy" />
        <h4>{product.title}</h4>
        <p>{product.description}</p>
      </button>
      <div className="price">{money(product.price)}</div>
      <button onClick={() => onAdd(product.id)} disabled={!product.stock}>Add to cart</button>
    </article>
  );
}
