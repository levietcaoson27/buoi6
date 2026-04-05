import './App.css';
import { useState } from 'react';
import { CounterProvider } from './component/CounterContext';
import { ThemeProvider } from './component/ThemeContext';
import { AuthProvider } from './component/AuthContext';
import { TodoProvider } from './component/TodoContext';
import { CartProvider } from './component/CartContext';
import { NotificationProvider } from './component/NotificationContext';
import { UsersProvider } from './component/UsersContext';
import { SearchProvider } from './component/SearchContext';


import CounterApp from './component/CounterApp';
import ThemeApp from './component/ThemeApp';
import AuthApp from './component/AuthApp';
import TodoApp from './component/TodoApp';
import CartApp from './component/CartApp';
import NotificationApp from './component/NotificationApp';
import UsersApp from './component/UsersApp';
import SearchApp from './component/SearchApp';
import AuthAppReal from './component/AuthAppReal';
import { AuthProviderReal } from './component/AuthContextReal';  


function App() {
  const [currentPage, setCurrentPage] = useState('bai1');

  return (
    <ThemeProvider>
      <NotificationProvider>
        <div className="App">
          <div className="navigation">
            <button onClick={() => setCurrentPage('bai1')} className={currentPage === 'bai1' ? 'active' : ''}>
              Bài 1: Counter
            </button>
            <button onClick={() => setCurrentPage('bai2')} className={currentPage === 'bai2' ? 'active' : ''}>
              Bài 2: Theme
            </button>
            <button onClick={() => setCurrentPage('bai3')} className={currentPage === 'bai3' ? 'active' : ''}>
              Bài 3: Auth Giả Lập
            </button>
            <button onClick={() => setCurrentPage('bai4')} className={currentPage === 'bai4' ? 'active' : ''}>
              Bài 4: Todo
            </button>
            <button onClick={() => setCurrentPage('bai5')} className={currentPage === 'bai5' ? 'active' : ''}>
              Bài 5: Cart
            </button>
            <button onClick={() => setCurrentPage('bai6')} className={currentPage === 'bai6' ? 'active' : ''}>
              Bài 6: Notification
            </button>
            <button onClick={() => setCurrentPage('bai7')} className={currentPage === 'bai7' ? 'active' : ''}>
              Bài 7: Users
            </button>
            <button onClick={() => setCurrentPage('bai8')} className={currentPage === 'bai8' ? 'active' : ''}>
              Bài 8: Search
            </button>
            <button onClick={() => setCurrentPage('bai9')} className={currentPage === 'bai9' ? 'active' : ''}>
              Bài 9: Auth + Token
            </button>
          </div>

          {currentPage === 'bai1' && (
            <CounterProvider>
              <CounterApp />
            </CounterProvider>
          )}

          {currentPage === 'bai2' && <ThemeApp />}

          {currentPage === 'bai3' && (
            <AuthProvider>
              <AuthApp />
            </AuthProvider>
          )}

          {currentPage === 'bai4' && (
            <TodoProvider>
              <TodoApp />
            </TodoProvider>
          )}

          {currentPage === 'bai5' && (
            <CartProvider>
              <CartApp />
            </CartProvider>
          )}

          {currentPage === 'bai6' && <NotificationApp />}

          {currentPage === 'bai7' && (
            <UsersProvider>
              <UsersApp />
            </UsersProvider>
          )}

          {currentPage === 'bai8' && (
            <SearchProvider>
              <SearchApp />
            </SearchProvider>
          )}

          {/* Bài 9 - Phải bọc Provider */}
          {currentPage === 'bai9' && (
            <AuthProviderReal>
              <AuthAppReal />
            </AuthProviderReal>
          )}
        </div>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;