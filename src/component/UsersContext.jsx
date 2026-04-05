import { createContext, useContext, useState } from 'react';

const UsersContext = createContext();

export const useUsers = () => useContext(UsersContext);

export const UsersProvider = ({ children }) => {
  const [state, setState] = useState({
    data: [],
    loading: false,
    error: null
  });

  const fetchUsers = async () => {
    setState({ data: [], loading: true, error: null });

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      
      if (!response.ok) {
        throw new Error('Không thể tải dữ liệu');
      }

      const users = await response.json();
      
      setState({
        data: users,
        loading: false,
        error: null
      });
    } catch (err) {
      setState({
        data: [],
        loading: false,
        error: err.message
      });
    }
  };

  return (
    <UsersContext.Provider value={{ ...state, fetchUsers }}>
      {children}
    </UsersContext.Provider>
  );
};