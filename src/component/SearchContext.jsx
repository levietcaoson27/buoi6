import { createContext, useContext, useState, useCallback } from 'react';

const SearchContext = createContext();

export const useSearch = () => useContext(SearchContext);

export const SearchProvider = ({ children }) => {
  const [state, setState] = useState({
    query: '',
    results: [],
    loading: false,
    error: null
  });

  const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  };

  const searchPosts = useCallback(debounce(async (searchQuery) => {
    if (!searchQuery.trim()) {
      setState(prev => ({ ...prev, results: [], loading: false }));
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?title_like=${encodeURIComponent(searchQuery)}`
      );

      if (!response.ok) {
        throw new Error('Không thể tìm kiếm dữ liệu');
      }

      const data = await response.json();

      setState({
        query: searchQuery,
        results: data,
        loading: false,
        error: null
      });
    } catch (err) {
      setState({
        query: searchQuery,
        results: [],
        loading: false,
        error: err.message
      });
    }
  }, 500), []);

  const setQuery = (newQuery) => {
    setState(prev => ({ ...prev, query: newQuery }));
    searchPosts(newQuery);
  };

  return (
    <SearchContext.Provider value={{ ...state, setQuery }}>
      {children}
    </SearchContext.Provider>
  );
};