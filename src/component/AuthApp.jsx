import { useAuth } from './AuthContext';
import { useTheme } from './ThemeContext';
import { useState } from 'react';

function AuthApp() {
  const { user, login, logout } = useAuth();
  const { theme } = useTheme();
  const [inputUsername, setInputUsername] = useState('');

  const handleLogin = () => {
    if (inputUsername.trim()) {
      login(inputUsername.trim());
      setInputUsername('');
    }
  };

  return (
    <div className="auth-container">
      <h1>Bài 3: Auth Giả Lập (Login / Logout)</h1>

      <div className="auth-card">
        {user ? (
          <div className="logged-in">
            <h2>Chào mừng, <span>{user.name}</span>!</h2>
            <p>Username: {user.username}</p>
            <button onClick={logout} className="logout-btn">
              Đăng xuất
            </button>
          </div>
        ) : (
          <div className="login-form">
            <h2>Đăng nhập</h2>
            <input
              type="text"
              placeholder="Nhập username"
              value={inputUsername}
              onChange={(e) => setInputUsername(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            />
            <button onClick={handleLogin} className="login-btn">
              Đăng nhập
            </button>
            <p className="hint">Thử username: admin hoặc bất kỳ tên nào</p>
          </div>
        )}
      </div>

      <div className="demo-section">
        <h3>Demo hiển thị user ở nhiều nơi</h3>
        <UserInfoBox title="Header" />
        <UserInfoBox title="Sidebar" />
        <UserInfoBox title="Footer" />
      </div>
    </div>
  );
}

function UserInfoBox({ title }) {
  const { user } = useAuth();

  return (
    <div className="user-info-box">
      <strong>{title}:</strong>
      {user ? (
        <span> Đã đăng nhập - {user.username}</span>
      ) : (
        <span> Chưa đăng nhập</span>
      )}
    </div>
  );
}

export default AuthApp;