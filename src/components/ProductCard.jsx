function ProductCard({ product, onAddToCart, isInCart }) {
  const handleClick = () => {
    onAddToCart(product);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="product-price">{product.price.toLocaleString()}원</p>
        <button 
          className={`add-button ${isInCart ? 'in-cart' : ''}`}
          onClick={handleClick}
        >
          {isInCart ? '담김 ✓' : '장바구니 담기'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;