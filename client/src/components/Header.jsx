export default function Header({ count, onHome, onCart }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">Shop<span>Zone</span></div>
        <nav className="nav">
          <a href="#" onClick={onHome}>Home</a>
          <a href="#products" onClick={onHome}>Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <button onClick={onCart}>Cart ({count})</button>
        </nav>
      </div>
    </header>
  );
}
