import ProductList from './ProductList';
import CartSummary from './CartSummary';

function CartApp() {
  return (
    <div className="cart-container">
      <h1>Bài 5: Giỏ Hàng</h1>
      <div className="cart-content">
        <ProductList />
        <CartSummary />
      </div>
    </div>
  );
}

export default CartApp; 