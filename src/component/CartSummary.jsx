import { useCart } from './CartContext';

function CartSummary() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart, getTotalPrice } = useCart();

  return (
    <div className="cart-summary">
      <h2>Giỏ hàng của bạn ({cart.length})</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">Giỏ hàng trống</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <h4>{item.name}</h4>
                  <p>{item.price.toLocaleString('vi-VN')} ₫</p>
                </div>

                <div className="quantity-control">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>

                <button onClick={() => removeFromCart(item.id)} className="remove-btn">
                  Xóa
                </button>
              </div>
            ))}
          </div>

          <div className="total">
            <strong>Tổng tiền:</strong>
            <span>{getTotalPrice().toLocaleString('vi-VN')} ₫</span>
          </div>
        </>
      )}
    </div>
  );
}

export default CartSummary;