import { useTheme } from './ThemeContext';

function ThemeApp() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="theme-container">
      <h1>Bài 2: Theme Toggle (Dark / Light)</h1>
      
      <div className="theme-card">
        <h2>Current Theme: <span className="theme-name">{theme.toUpperCase()}</span></h2>
        
        <button onClick={toggleTheme} className="toggle-btn">
          Chuyển sang {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>

        <p className="description">
          Toàn bộ ứng dụng sẽ thay đổi màu sắc theo theme.<br />
          Theme được lưu vào localStorage.
        </p>
      </div>

    </div>
  );
}

export default ThemeApp;