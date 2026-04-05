import { useNotification } from './NotificationContext';
import { useTheme } from './ThemeContext';

function NotificationApp() {
  const { showNotification } = useNotification();
  const { theme } = useTheme();

  return (
    <div className="notification-page">
      <h1>Bài 6: Notification System</h1>
      <p>Nhấn các nút bên dưới để hiển thị toast message</p>

      <div className="notification-buttons">
        <button 
          onClick={() => showNotification('Đăng nhập thành công!', 'success')}
          className="success-btn"
        >
          Success Message
        </button>

        <button 
          onClick={() => showNotification('Có lỗi xảy ra. Vui lòng thử lại!', 'error')}
          className="error-btn"
        >
          Error Message
        </button>

        <button 
          onClick={() => showNotification('Sản phẩm đã được thêm vào giỏ hàng', 'info')}
          className="info-btn"
        >
          Info Message
        </button>

        <button 
          onClick={() => showNotification('Cảnh báo: Số lượng sản phẩm sắp hết', 'warning')}
          className="warning-btn"
        >
          Warning Message
        </button>
      </div>

      <div className="demo-note">
        <p>Bạn có thể gọi <strong>showNotification()</strong> từ bất kỳ component nào trong app.</p>
      </div>
    </div>
  );
}

export default NotificationApp;