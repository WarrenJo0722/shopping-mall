function Header({ cartCount }) {
  return (
    <header className="header">
      <h1>🛍️ Shopping Mall</h1>
      <div className="cart-info">
        <span>🛒 장바구니</span>
        <span className="cart-count">{cartCount}</span>
      </div>
    </header>
  );
}

export default Header;