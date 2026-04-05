import { useUsers } from './UsersContext';
import { useEffect } from 'react';

function UsersApp() {
  const { data, loading, error, fetchUsers } = useUsers();

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="users-container">
      <h1>Bài 7: Fetch Users (Global Async)</h1>

      <div className="controls">
        <button onClick={fetchUsers} className="refresh-btn" disabled={loading}>
          {loading ? 'Đang tải...' : 'Tải lại dữ liệu'}
        </button>
      </div>

      {loading && <div className="loading">Đang tải danh sách user...</div>}

      {error && <div className="error-message">Lỗi: {error}</div>}

      {!loading && !error && (
        <div className="users-list">
          {data.map(user => (
            <div key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Username:</strong> {user.username}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Website:</strong> {user.website}</p>
              <p><strong>Company:</strong> {user.company.name}</p>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && data.length === 0 && (
        <p>Không có dữ liệu user nào.</p>
      )}
    </div>
  );
}

export default UsersApp;