import { money } from '../api';

export default function ProductDetails({ product, onAdd, onBack }) {
  return (
    <section className="details">
      <img src={product.thumbnail} alt={product.title} />
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p>{product.stock} in stock</p>
        <p><strong>{money(product.price)}</strong> {product.discountPercentage > 0 && `(${product.discountPercentage}% off in cart)`}</p>
        <button onClick={() => onAdd(product.id)} disabled={!product.stock}>Add to cart</button>{' '}
        <button className="plain" onClick={onBack}>Back</button>
      </div>
    </section>
  );
}
