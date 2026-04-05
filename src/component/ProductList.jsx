import { useCart } from './CartContext';

const products = [
  { id: 1, name: 'Áo Thun Cơ Bản', price: 250000 },
  { id: 2, name: 'Quần Jeans', price: 450000 },
  { id: 3, name: 'Giày Sneaker', price: 890000 },
  { id: 4, name: 'Mũ Lưỡi Trai', price: 150000 },
  { id: 5, name: 'Túi Xách', price: 320000 }
];

function ProductList() {
  const { addToCart } = useCart();

  return (
    <div className="product-list">
      <h2>Danh sách sản phẩm</h2>
      <div className="products">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p className="price">{product.price.toLocaleString('vi-VN')} ₫</p>
            <button onClick={() => addToCart(product)} className="add-to-cart-btn">
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;