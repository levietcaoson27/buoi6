import { useAuthReal } from './AuthContextReal';
import { useState } from 'react';

function AuthAppReal() {
  const { user, login, logout, fetchProtectedData } = useAuthReal();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [protectedData, setProtectedData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(username, password);
      setUsername('');
      setPassword('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchProtected = async () => {
    setLoading(true);
    try {
      const data = await fetchProtectedData();
      setProtectedData(data);
    } catch (err) {
      setError(err.message);
      if (err.message.includes('Token')) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <div className="auth-real-container">
        <h1>Bài 9: Auth + API + Token</h1>
        <div className="auth-card">
          <h2>Đã đăng nhập thành công!</h2>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>First Name:</strong> {user.firstName}</p>
          <p><strong>Last Name:</strong> {user.lastName}</p>

          <div className="actions">
            <button onClick={handleFetchProtected} disabled={loading}>
              Gọi API Protected (/auth/me)
            </button>
            <button onClick={logout} className="logout-btn">
              Đăng xuất
            </button>
          </div>

          {protectedData && (
            <div className="protected-result">
              <h3>Dữ liệu từ API Protected:</h3>
              <pre>{JSON.stringify(protectedData, null, 2)}</pre>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="auth-real-container">
      <h1>Bài 9: Auth + API + Token</h1>
      <div className="auth-card">
        <h2>Đăng nhập (Real API)</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>

        {error && <p className="error-text">{error}</p>}

        <div className="hint">
          <p>Thử tài khoản:</p>
          <strong>username:</strong> emilys <br />
          <strong>password:</strong> emilyspass
        </div>
      </div>
    </div>
  );
}

export default AuthAppReal;