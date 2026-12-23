export default function SearchBar({ value, onChange }) {
  return (
    <input className="search" type="search" aria-label="Search products"
      placeholder="Search products, e.g. phone" value={value}
      onChange={e => onChange(e.target.value)} />
  );
}
