import { createContext, useContext, useState, useEffect } from 'react';

const AuthContextReal = createContext();

export const useAuthReal = () => useContext(AuthContextReal);

export const AuthProviderReal = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load token từ localStorage khi mở app
  useEffect(() => {
    const savedToken = localStorage.getItem('accessToken');
    const savedUser = localStorage.getItem('user');

    if (savedToken) {
      setToken(savedToken);
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const response = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          password,
          expiresInMins: 30
        })
      });

      if (!response.ok) {
        throw new Error('Tên đăng nhập hoặc mật khẩu không đúng');
      }

      const data = await response.json();

      // Lưu vào state và localStorage
      setToken(data.accessToken);
      setUser(data);

      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('user', JSON.stringify(data));

      return data;
    } catch (err) {
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
  };

  const fetchProtectedData = async () => {
    if (!token) throw new Error('Chưa đăng nhập');

    const response = await fetch('https://dummyjson.com/auth/me', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Token không hợp lệ hoặc hết hạn');
    }

    return await response.json();
  };

  return (
    <AuthContextReal.Provider value={{
      user,
      token,
      loading,
      login,
      logout,
      fetchProtectedData
    }}>
      {children}
    </AuthContextReal.Provider>
  );
};