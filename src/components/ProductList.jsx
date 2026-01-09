import ProductCard from './ProductCard';

function ProductList({ products, cart, onAddToCart }) {
  return (
    <section className="product-list">
      <h2>상품 목록</h2>
      <div className="products-grid">
        {products.map((product) => {
          const isInCart = cart.some(item => item.id === product.id);
          
          return (
            <ProductCard 
              key={product.id} 
              product={product}
              onAddToCart={onAddToCart}
              isInCart={isInCart}
            />
          );
        })}
      </div>
    </section>
  );
}

export default ProductList;