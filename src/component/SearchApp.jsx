import { useSearch } from './SearchContext';

function SearchApp() {
  const { query, results, loading, error, setQuery } = useSearch();

  return (
    <div className="search-container">
      <h1>Bài 8: Search + Debounce + API</h1>

      <div className="search-box">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm kiếm bài viết theo tiêu đề..."
          className="search-input"
        />
        <p className="search-hint">
          Nhập từ khóa và dừng gõ 500ms để gọi API (debounce)
        </p>
      </div>

      {loading && <div className="loading">Đang tìm kiếm...</div>}

      {error && <div className="error-message">Lỗi: {error}</div>}

      {!loading && results.length > 0 && (
        <div className="results">
          <h2>Kết quả tìm kiếm ({results.length})</h2>
          <div className="results-list">
            {results.map(post => (
              <div key={post.id} className="result-card">
                <h3>{post.title}</h3>
                <p>{post.body.substring(0, 150)}...</p>
                <small>User ID: {post.userId}</small>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && query && results.length === 0 && (
        <p className="no-results">Không tìm thấy bài viết nào khớp với từ khóa "{query}"</p>
      )}

      {!query && (
        <p className="start-message">Hãy nhập từ khóa để bắt đầu tìm kiếm</p>
      )}
    </div>
  );
}

export default SearchApp;