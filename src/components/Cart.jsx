import CartItem from './CartItem';

function Cart({ cart, onIncrease, onDecrease, onRemove }) {
  // 총 금액 계산
  const totalPrice = cart.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);

  // 장바구니가 비어있을 때
  if (cart.length === 0) {
    return (
      <section className="cart">
        <h2>장바구니</h2>
        <div className="empty-cart">
          <p>🛒</p>
          <p>장바구니가 비어있습니다</p>
        </div>
      </section>
    );
  }

  // 장바구니에 아이템이 있을 때
  return (
    <section className="cart">
      <h2>장바구니</h2>
      <div className="cart-items">
        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
            onRemove={onRemove}
          />
        ))}
      </div>
      <div className="cart-summary">
        <div className="total-price">
          <span>총 금액</span>
          <span className="price">{totalPrice.toLocaleString()}원</span>
        </div>
        <button className="checkout-button">주문하기</button>
      </div>
    </section>
  );
}

export default Cart;