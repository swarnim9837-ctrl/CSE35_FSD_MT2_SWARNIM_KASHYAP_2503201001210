import ProductCard from './ProductCard';

export default function ProductList({ products, ...actions }) {
  if (!products.length) return <p>No products found. Try another word.</p>;
  const categories = [...new Set(products.map(p => p.category))];
  return categories.map(category => (
    <section key={category}>
      <h2>{category}</h2>
      <div className="products">
        {products.filter(p => p.category === category)
          .map(p => <ProductCard key={p.id} product={p} {...actions} />)}
      </div>
    </section>
  ));
}
